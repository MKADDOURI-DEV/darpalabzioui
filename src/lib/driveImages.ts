/**
 * Photos hébergées sur Google Drive (dossier partagé "anyone with the link").
 * Pour changer le mapping chambre -> dossier, modifier uniquement ce fichier.
 */
export const driveImg = (src: string, width = 1600) =>
  src.startsWith('/') ? src : `https://lh3.googleusercontent.com/d/${src}=w${width}`;

// Photos locales (public/assets/photos). folderN = dossier N du zip fourni.
export const DRIVE_FOLDERS = {
  folder1: ['/assets/photos/1/dsc3865.jpg','/assets/photos/1/dsc3915.jpg','/assets/photos/1/dsc3928.jpg','/assets/photos/1/dsc3934.jpg'],
  folder2: ['/assets/photos/2/dsc3962.jpg','/assets/photos/2/dsc3965.jpg'],
  folder3: ['/assets/photos/3/dsc3980.jpg','/assets/photos/3/dsc3995.jpg','/assets/photos/3/dsc4007.jpg','/assets/photos/3/dsc4028.jpg','/assets/photos/3/dsc4049.jpg'],
  folder4: ['/assets/photos/4/dsc4082.jpg','/assets/photos/4/dsc4070.jpg','/assets/photos/4/dsc4061.jpg'],
  espaces: ['/assets/photos/espaces/dsc4091.jpg','/assets/photos/espaces/dsc4109.jpg','/assets/photos/espaces/dsc4147.jpg'],
} as const;

// Mapping chambre -> dossier (à ajuster si besoin)
export const ROOM_FOLDERS = {
  double: DRIVE_FOLDERS.folder3,
  twin: DRIVE_FOLDERS.folder2,
  triple: DRIVE_FOLDERS.folder1,
} as const;

// Vidéo du hero: fichier compressé à placer dans public/assets/video/hero.mp4
// Tant que le fichier n'existe pas (ou en cas d'erreur), le hero affiche la photo.
export const HERO_VIDEO_URL = '/assets/video/hero.mp4';
export const HERO_POSTER = driveImg(DRIVE_FOLDERS.espaces[0], 1920);

// Moteur de réservation Nozoul
export const NOZOUL_BOOKING_URL =
  'https://dar-ba-labzioui.nozoul.ma/#/be/5088ac11-f29f-4eff-bf9d-4281884e42e5/book';
