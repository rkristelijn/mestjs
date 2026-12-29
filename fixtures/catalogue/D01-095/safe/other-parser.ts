// catalogue D01-095, safe form: a doctype handler on a non-sax emitter.
import { EventEmitter } from 'events';

const bus = new EventEmitter();
bus.on('doctype', (name: string) => console.log('plain event', name));
bus.emit('doctype', 'html');
