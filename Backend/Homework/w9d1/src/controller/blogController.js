import { ObjectId } from 'mongodb';
import { matchedData } from 'express-validator';
import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';

const derive = promisify(scrypt);
const publicFields = { passwordHash: 0, salt: 0 };
const body = req => matchedData(req, { locations: ['body'] });

function endpoint(action) {
  return (req, res, next) => action(req, res).catch(next);
}

function sendRecord(res, record) {
  if (!record) return res.status(404).json({ success: false, message: 'Record not found' });
  return res.json({ success: true, data: record });
}

export function handlers(collection) {
  const records = req => req.app.locals.db.collection(collection);
  const byId = req => ({ _id: new ObjectId(req.params.id) });
  return {
    create: endpoint(async (req, res) => {
      const { password, confirmPassword, ...data } = body(req);
      const record = { ...data, createdAt: new Date() };
      if (collection === 'users') {
        record.salt = randomBytes(16).toString('hex');
        record.passwordHash = (await derive(password, record.salt, 64)).toString('hex');
      }
      const { insertedId } = await records(req).insertOne(record);
      res.status(201).json({ success: true, data: { ...data, _id: insertedId } });
    }),
    login: endpoint(async (req, res) => {
      const { email, password } = body(req);
      const user = await records(req).findOne({ email });
      if (!user?.passwordHash || !timingSafeEqual(await derive(password, user.salt, 64), Buffer.from(user.passwordHash, 'hex'))) {
        return res.status(401).json({ success: false, message: 'Invalid email or password' });
      }
      res.json({ success: true, data: { _id: user._id, email: user.email } });
    }),
    get: endpoint(async (req, res) => sendRecord(res, await records(req).findOne(byId(req), { projection: publicFields }))),
    update: endpoint(async (req, res) => {
      const updated = await records(req).findOneAndUpdate(byId(req), { $set: body(req) },
        { returnDocument: 'after', projection: publicFields });
      sendRecord(res, updated);
    }),
    remove: endpoint(async (req, res) => sendRecord(res, await records(req).findOneAndDelete(byId(req), { projection: publicFields }))),
    list: endpoint(async (req, res) => {
      const { page = 1, limit = 20, sort = '-createdAt', tag, search, ...filter } = matchedData(req, { locations: ['query'] });
      if (tag) filter.tags = tag;
      if (search) {
        const pattern = { $regex: RegExp.escape(search), $options: 'i' };
        filter.$or = [{ title: pattern }, { content: pattern }];
      }
      const key = sort.replace(/^-/, '');
      const data = await records(req).find(filter).sort({ [key]: sort.startsWith('-') ? -1 : 1, _id: 1 })
        .skip((page - 1) * limit).limit(limit).toArray();
      res.json({ success: true, data });
    })
  };
}
