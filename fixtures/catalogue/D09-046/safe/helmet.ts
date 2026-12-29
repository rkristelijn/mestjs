// catalogue D09-046, safe form: COOP left on, COEP off is a separate header.
import helmet from 'helmet';

export const headers = helmet({ crossOriginEmbedderPolicy: false });
