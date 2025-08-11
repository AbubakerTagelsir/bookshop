

export async function handler(event: any){
    console.log('GetBooks Handler invoked with event:', event);
    return {
        statusCode: 200,
        body: JSON.stringify({
            message: 'Get Books Handler',
            input: event,
        }),
    };
}