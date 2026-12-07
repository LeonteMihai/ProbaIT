import mongoose from 'mongoose';

// Collection and field names (nume, parola, email, telefon) stay as in the first version,
// so accounts created before the refactor keep working.
const userSchema = new mongoose.Schema(
    {
        nume: {
            type: String,
            required: [true, 'Name is required'],
            trim: true,
            minlength: [2, 'Name must be between 2 and 50 characters'],
            maxlength: [50, 'Name must be between 2 and 50 characters']
        },
        email: {
            type: String,
            required: [true, 'Email is required'],
            unique: true,
            lowercase: true,
            trim: true,
            match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email']
        },
        parola: {
            // bcrypt hash; plain-text values from the first version are hashed at the next login
            type: String,
            required: [true, 'Password is required']
        },
        telefon: {
            type: String,
            required: [true, 'Phone is required'],
            trim: true,
            match: [/^\+?[0-9\s\-()]{10,20}$/, 'Please provide a valid phone']
        },
        avatarUploadId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Upload',
            default: null
        }
    },
    {
        timestamps: true,
        collection: 'users'
    }
);

userSchema.methods.toJSON = function () {
    const user = this.toObject();
    delete user.parola;
    return user;
};

export const User = mongoose.model('User', userSchema);
