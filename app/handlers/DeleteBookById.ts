

export async function handler(event: any){
    console.log('Delete book Handler invoked with event:', event);
    return {
        statusCode: 200,
        body: JSON.stringify({
            message: 'Delete Books Handler',
            input: event,
        }),
    };
}