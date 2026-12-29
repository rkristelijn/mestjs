// catalogue D02-011, safe form: upload destination outside the static root, with limits.
import { ServeStaticModule } from '@nestjs/serve-static';
import { diskStorage } from 'multer';
export const imports = [ServeStaticModule.forRoot({ rootPath: '/srv/app/public' })];
export const storage = diskStorage({ destination: '/var/data/uploads' });
export const limits = { fileSize: 2 * 1024 * 1024 };
