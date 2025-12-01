import {Handler, PipelineContext} from '../Handler';
import fs from 'fs';
import path from 'path';

export class SaveHandler extends Handler {
    async handle(context: PipelineContext): Promise<void> {
        if (context.isValid) {
            console.log(`Step 3: Saving valid record...`);
            console.log(`Last data of context: `, context);
            // Logic ghi file CSV output (như trong pipeline.js cũ)
        } else {
            console.log(`Step 3: Saving ERROR record...`);
            // Logic ghi file error
        }
    }
}