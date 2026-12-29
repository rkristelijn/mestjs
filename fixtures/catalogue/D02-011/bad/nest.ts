// catalogue D02-011, bad form. INTENTIONAL (CWE-434): ServeStatic over uploads, in public.
import { ServeStaticModule } from '@nestjs/serve-static';
import { diskStorage } from 'multer';
export const imports = [ServeStaticModule.forRoot({ rootPath: '/srv/app/public/uploads' })];
export const storage = diskStorage({ destination: './public/uploads' });
