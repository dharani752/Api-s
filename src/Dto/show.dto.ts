import { Expose } from 'class-transformer';

export class ShowDTO {
  @Expose()
  Name: string;

  @Expose()
  Country: string;
}
