import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema({ _id: false })
export class Location {
  @Prop()
  city?: string;

  @Prop()
  state?: string;

  @Prop()
  country?: string;

  @Prop()
  lat?: string;

  @Prop()
  long?: string;
}

export const LocationSchema = SchemaFactory.createForClass(Location);
