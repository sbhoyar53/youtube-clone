export interface commentdata {
    name: string,
    text: string,
    replies: commentdata[] // recursive type
}