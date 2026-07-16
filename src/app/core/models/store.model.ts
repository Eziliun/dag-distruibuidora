import { ImageAsset } from './image-asset.model';

export interface StoreHours {
  readonly label: string;
  readonly schemaValue: readonly string[];
}

export interface Store {
  readonly id: string;
  readonly name: string;
  readonly streetAddress: string;
  readonly district: string;
  readonly city: string;
  readonly state: 'CE';
  readonly postalCode: string;
  readonly phone: string;
  readonly whatsapp: string;
  readonly hours: StoreHours;
  readonly latitude: number;
  readonly longitude: number;
  readonly directionsUrl: string;
  readonly image: ImageAsset;
  readonly isMock: boolean;
}
