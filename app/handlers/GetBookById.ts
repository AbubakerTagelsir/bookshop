

export async function handler(event: any){
    console.log('Get Book by id Handler invoked with event:', event);
    return {
        statusCode: 200,
        body: JSON.stringify({
            message: 'Get Book by id Handler',
            input: event,
        }),
    };
}