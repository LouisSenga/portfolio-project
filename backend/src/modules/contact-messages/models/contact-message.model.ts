import { DataTypes, Model } from "sequelize";
import type {
  CreationOptional,
  InferAttributes,
  InferCreationAttributes,
} from "sequelize";
import { z } from "zod";
import { sequelize } from "../../../config/database.js";

const normalizedString = (maxLength: number) =>
  z
    .string()
    .trim()
    .min(1, "This field is required.")
    .max(maxLength, `This field must not exceed ${maxLength} characters.`);

export const contactMessageStatuses = ["NEW", "READ", "ARCHIVED"] as const;
export type ContactMessageStatus = (typeof contactMessageStatuses)[number];

export const createContactMessageSchema = z
  .object({
    name: normalizedString(100),
    email: z
      .string()
      .trim()
      .email("A valid email address is required.")
      .max(254),
    subject: normalizedString(160),
    message: normalizedString(5000),
  })
  .strict();

export type CreateContactMessageInput = z.infer<
  typeof createContactMessageSchema
>;

export const contactMessageStatusSchema = z.enum(contactMessageStatuses);

export const updateContactMessageStatusSchema = z
  .object({
    status: contactMessageStatusSchema,
  })
  .strict();

export const listContactMessagesSchema = z.object({
  status: contactMessageStatusSchema.optional(),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(25),
});

export type ListContactMessagesInput = z.infer<
  typeof listContactMessagesSchema
>;

export class ContactMessage extends Model<
  InferAttributes<ContactMessage>,
  InferCreationAttributes<ContactMessage>
> {
  declare id: CreationOptional<string>;
  declare name: string;
  declare email: string;
  declare subject: string;
  declare message: string;
  declare status: CreationOptional<ContactMessageStatus>;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
}

ContactMessage.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING(254),
      allowNull: false,
    },
    subject: {
      type: DataTypes.STRING(160),
      allowNull: false,
    },
    message: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM(...contactMessageStatuses),
      allowNull: false,
      defaultValue: "NEW",
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "contact_messages",
    underscored: true,
    indexes: [{ fields: ["status", "created_at"] }],
  },
);
