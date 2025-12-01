import {Handler, PipelineContext} from '../Handler';
import { EntityFactory } from '../../core/EntityFactory';

// nhận vào tên table + dữ liệu dưới dạng {} rồi tạo instance từ  class tương ứng
export class ParseHandler extends Handler {
    async handle(context: PipelineContext): Promise<void> {
        console.log(`Step 1: Parsing data for ${context.tableName}`);
        try {
            // Dùng Factory để tạo object, lúc này context sẽ được bổ sung thêm giá trị cho property context.entity
            context.entity = EntityFactory.create(context.tableName, context.rawData);
            console.log("Parsed Entity:", context.entity);
            await super.handle(context);
        } catch (e) {
            console.error("Lỗi Parse:", e);
        }
    }
}