import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { Location, LocationSchema } from './location.schema';

export type ProfileDocument = Profile & Document;

@Schema()
export class Profile {
  @Prop({ required: true, unique: true, index: true })
  profileId: string;

  @Prop({ required: true })
  name: string;

  @Prop()
  company: string;

  @Prop()
  role: string;

  @Prop()
  phone: string;

  @Prop()
  email: string;

  @Prop()
  website: string;

  @Prop()
  instagram: string;

  @Prop()
  linkedin: string;

  @Prop()
  whatsapp: string;

  @Prop()
  profileImageUrl: string;

  @Prop()
  contactAddress: string;

  @Prop({ type: LocationSchema })
  location?: Location;

  @Prop()
  qrCodeUrl: string;
}

export const ProfileSchema = SchemaFactory.createForClass(Profile);
