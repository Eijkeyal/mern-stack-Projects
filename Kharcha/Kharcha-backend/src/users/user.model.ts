import { Schema, model, InferSchemaType, HydratedDocument } from 'mongoose';

export const CURRENCIES = ['NPR', 'USD', 'INR', 'EUR'] as const;
export type Currency = (typeof CURRENCIES)[number];

const userSchema = new Schema(
  {
    uid: { type: String, index: true, trim: true, sparse: true }, // ← now optional (jwt mode has no uid)
    email: { type: String, lowercase: true, trim: true, index: true, required: true },
    name: { type: String, trim: true, default: '' },
    passwordHash: { type: String, select: false }, // ← new, hidden from queries
    photoUrl: { type: String, default: null },
    currency: { type: String, enum: CURRENCIES, default: 'NPR' },
    aiEnabled: { type: Boolean, default: true },
    onboardingCompleted: { type: Boolean, default: false },
    lastLoginAt: { type: Date, default: null },
    deletedAt: { type: Date, default: null },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform(_doc, ret: Record<string, unknown>) {
        ret.id = ret._id;
        delete ret._id;
        delete ret.__v;
        delete ret.deletedAt;
        delete ret.passwordHash;
        return ret;
      },
    },
  },
);

userSchema.index({ uid: 1, deletedAt: 1 });
userSchema.index({ email: 1 }, { unique: true, sparse: true });

export type UserDoc = HydratedDocument<InferSchemaType<typeof userSchema>>;
export const User = model('User', userSchema);