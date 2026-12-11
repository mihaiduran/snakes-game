/** The file object Multer (memory storage) puts on the request. */
export type UploadedImageFile = {
  originalname: string;
  mimetype: string;
  size: number;
  buffer: Buffer;
};

export type AuthenticatedUser = {
  sub: number;
  username: string;
};

export type ProfilePictureResponse = {
  profilePictureKey: string;
};
