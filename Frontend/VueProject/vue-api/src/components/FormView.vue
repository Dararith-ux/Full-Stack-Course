<template>
  <div class="max-w-md mx-auto p-8">
    <h2 class="text-2xl font-bold mb-6">Register</h2>
    
    <form @submit.prevent="handleSubmit" class="space-y-4">
      <!-- Username -->
      <div>
        <label class="block text-sm font-medium mb-1">Username</label>
        <input
          :value="form.username"
          @input="handleChange('username', $event.target.value)"
          @blur="handleBlur('username')"
          type="text"
          class="w-full px-4 py-2 border rounded focus:ring-2 focus:ring-blue-500"
          :class="{ 'border-red-500': touched.username && errors.username }"
        />
        <p v-if="touched.username && errors.username" class="text-red-500 text-sm mt-1">
          {{ errors.username }}
        </p>
      </div>
      
      <!-- Email -->
      <div>
        <label class="block text-sm font-medium mb-1">Email</label>
        <input
          :value="form.email"
          @input="handleChange('email', $event.target.value)"
          @blur="handleBlur('email')"
          type="email"
          class="w-full px-4 py-2 border rounded focus:ring-2 focus:ring-blue-500"
          :class="{ 'border-red-500': touched.email && errors.email }"
        />
        <p v-if="touched.email && errors.email" class="text-red-500 text-sm mt-1">
          {{ errors.email }}
        </p>
      </div>
      
      <!-- Password -->
      <div>
        <label class="block text-sm font-medium mb-1">Password</label>
        <input
          :value="form.password"
          @input="handleChange('password', $event.target.value)"
          @blur="handleBlur('password')"
          type="password"
          class="w-full px-4 py-2 border rounded focus:ring-2 focus:ring-blue-500"
          :class="{ 'border-red-500': touched.password && errors.password }"
        />
        <p v-if="touched.password && errors.password" class="text-red-500 text-sm mt-1">
          {{ errors.password }}
        </p>
      </div>
      
      <button
        type="submit"
        :disabled="!isValid"
        class="w-full py-2 px-4 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:bg-gray-300"
      >
        Register
      </button>
    </form>
  </div>
</template>

<script setup>
import { useForm } from '../composable/useForm';
import { required, email, minLength } from '../composable/validators';

const initialValues = {
  username: '',
  email: '',
  password: ''
};

const validationRules = {
  username: [
    required('Username is required'),
    minLength(3, 'Username must be at least 3 characters')
  ],
  email: [
    required('Email is required'),
    email('Please enter a valid email')
  ],
  password: [
    required('Password is required'),
    minLength(6, 'Password must be at least 6 characters')
  ]
};

const { form, errors, touched, handleBlur, handleChange, validateAll, reset, isValid } = useForm(
  initialValues,
  validationRules
);

const handleSubmit = () => {
  if (validateAll()) {
    console.log('Form submitted:', form);
    alert('Registration successful!');
    reset();
  }
};
</script>