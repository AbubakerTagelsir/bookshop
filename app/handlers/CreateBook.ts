import z from 'zod';

const bookSchema = z.object({
    title: z.string()
});

class CreateBookHandler {
    constructor() {
        // Initialization code if needed
    }

    async processEvent(event: any) {
        console.log('CreateBookHandler invoked with event:', event);
        const body = event.body ? JSON.parse(event.body) : {};

        // validation for body
        bookSchema.parse(body)
        return {
            statusCode: 200,
            body: JSON.stringify({
                message: 'Create Book Handler',
                input: event,
            }),
        };
    }
}



export async function handler(event: any){
    try{
        const createBookHandler = new CreateBookHandler();
        return await createBookHandler.processEvent(event);
    
    } catch (error) {
        console.error('Error in CreateBook handler:', error);
        return {
            statusCode: 500,
            body: JSON.stringify({
                message: 'Internal Server Error'
            }),
        };
    }
}