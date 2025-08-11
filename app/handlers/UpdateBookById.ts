

export async function handler(event: any){
    console.log('update Book Handler invoked with event:', event);
    return {
        statusCode: 200,
        body: JSON.stringify({
            message: 'Update Books Handler',
            input: event,
        }),
    };
}