import { Transformer } from '../../core/Transformer';
import {Handler, PipelineContext} from '../Handler';

export class TransformationHandler extends Handler {
    async handle(context: PipelineContext): Promise<void> {
        console.log(`[Step 1.5] Transforming: Đang chuẩn hóa dữ liệu...`);
        try {
            const transformer = new Transformer<any>();
            // Biến đổi object entity ngay tại chỗ
            transformer.process(context.entity);
            
            // Log nhẹ để debug xem dữ liệu đổi thế nào
            // console.log("   -> Data after transform:", context.entity);
            
            await super.handle(context);
        } catch (e) {
            console.error("❌ Lỗi Transform:", e);
            // Tùy chọn: Có thể dừng hoặc đánh dấu lỗi
        }
    }
}