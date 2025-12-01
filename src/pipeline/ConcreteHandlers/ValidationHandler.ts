import {Handler, PipelineContext} from '../Handler';
import { Validator } from '../../core/Validator';

export class ValidationHandler extends Handler {
    async handle(context: PipelineContext): Promise<void> {
        console.log(`Step 2: Validating...`);
        
        // Dùng Generic Validator
        const validator = new Validator<any>(); 
        const result = validator.validate(context.entity);
        // sau khi validate, giá trị của trường context.isValid và context.errors đã được bổ sung
        context.isValid = result.isValid;
        context.errors = result.errors;

        if (result.isValid) {
             await super.handle(context);
        } else {
             console.warn("Validation Failed:", result.errors);
             // Có thể quyết định dừng chain tại đây hoặc vẫn đi tiếp để log lỗi
             await super.handle(context);
        }
    }
}