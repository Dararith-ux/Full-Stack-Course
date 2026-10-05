const userSchema = {
    name: {
        required: true,
        type: 'string',
        minLength: 2,
        maxLength: 50
    },
    email: {
        required: true,
        type: 'email'
    },
    age: {
        required: false,
        type: 'number',
        min: 18,
        max: 100
    }
}

export { userSchema }