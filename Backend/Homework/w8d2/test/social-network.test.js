import { test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import express from 'express';
import mongoose from 'mongoose';
import router from '../src/routers/index.js';

test('required social network endpoints and relationships', async (t) => {
  const dbName = 'w8d2_test_' + randomUUID().replaceAll('-', '');
  await mongoose.connect(process.env.TEST_MONGODB_URI || 'mongodb://127.0.0.1:27017', {
    dbName, serverSelectionTimeoutMS: 5000
  });
  t.after(async () => {
    try { await mongoose.connection.dropDatabase(); }
    finally { await mongoose.disconnect(); }
  });
  await Promise.all(Object.values(mongoose.models).map(model => model.init()));
  const app = express();
  app.use(express.json());
  app.use('/api', router);
  const server = app.listen(0, '127.0.0.1');
  await new Promise((resolve, reject) => server.once('listening', resolve).once('error', reject));
  t.after(() => new Promise(resolve => server.close(resolve)));
  async function request(method, path, status, body) {
    const response = await fetch('http://127.0.0.1:' + server.address().port + '/api' + path, {
      method, headers: { 'content-type': 'application/json' }, body: JSON.stringify(body)
    });
    const json = await response.json();
    assert.equal(response.status, status, method + ' ' + path + ' ' + JSON.stringify(json));
    return json;
  }
  async function register(name) {
    const { data } = await request('POST', '/users', 201, { name, username: name, email: name + '@example.com', password: 'example123' });
    assert.equal(data.password, undefined);
    return data._id;
  }
  const alice = await register('alice');
  const bob = await register('bob');
  const cara = await register('cara');
  const user = '/users/' + bob;
  const follower = { followerId: alice };
  await request('PUT', user, 200, { bio: 'Hello!' });
  await request('POST', user + '/follow', 400, { followerId: bob });
  await request('POST', user + '/follow', 201, follower);
  await request('POST', user + '/follow', 400, follower);
  assert.equal((await request('GET', user + '/followers', 200)).data[0].follower.username, 'alice');
  assert.equal((await request('GET', '/users/' + alice + '/following', 200)).data[0].following.username, 'bob');
  const status = '/users/' + alice + '/is-following/' + bob;
  assert.equal((await request('GET', status, 200)).isFollowing, true);
  async function post(author, content, visibility = 'public') {
    return (await request('POST', '/posts', 201, { author, content, visibility })).data._id;
  }
  const first = await post(bob, 'First');
  const second = await post(bob, 'Second', 'followers');
  await post(bob, 'Private', 'private');
  await post(alice, 'My post');
  await post(cara, 'Unrelated');
  const feed = '/posts/feed/' + alice;
  assert.deepEqual((await request('GET', feed, 200)).data.map(p => p._id), [second, first]);
  for (const path of [user + '/posts', '/posts/user/' + bob]) {
    assert.equal((await request('GET', path, 200)).count, 3);
  }
  const profile = (await request('GET', user, 200)).data;
  assert.equal(profile.followerCount, 1);
  assert.equal(profile.postCount, 3);
  assert.equal((await request('GET', '/users/' + alice, 200)).data.followingCount, 1);
  const path = '/posts/' + first;
  assert.equal((await request('GET', path, 200)).data.author.username, 'bob');
  for (let i = 0; i < 2; i++) assert.equal((await request('POST', path + '/like', 200, { userId: alice })).likeCount, 1);
  assert.equal((await request('DELETE', path + '/unlike', 200, { userId: alice })).likeCount, 0);
  const comment = (await request('POST', path + '/comments', 201, { authorId: alice, text: 'Nice!' })).data;
  assert.equal(comment.author.username, 'alice');
  assert.equal((await request('GET', path, 200)).data.commentCount, 1);
  await request('DELETE', path + '/comments/' + comment._id, 200);
  assert.equal((await request('GET', path, 200)).data.commentCount, 0);
  await request('DELETE', user + '/unfollow', 200, follower);
  assert.equal((await request('GET', status, 200)).isFollowing, false);
  assert.equal((await request('GET', feed, 200)).count, 0);
  await request('DELETE', path, 200);
  await request('GET', path, 404);
});
