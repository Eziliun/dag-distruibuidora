import { ImageAsset } from './image-asset.model';

export interface MagazineEdition {
  readonly id: string;
  readonly title: string;
  readonly edition: number;
  readonly month: string;
  readonly year: number;
  readonly cover: ImageAsset;
  readonly viewerUrl: string;
  readonly shareUrl: string;
  readonly isCurrent: boolean;
}
