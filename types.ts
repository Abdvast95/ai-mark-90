export interface ImageFile {
  file: File;
  base64: string;
}

export type AnimationType = 'none' | 'pulse' | 'spin' | 'bounce' | 'shake' | 'tada' | 'flip-3d';