export default function BlogCard({username, title, content}: {username: string, title: string, content: string}){
    return <div className="bg-gray-900 p-2">
        <h1 className="font-bold">{username}</h1>
        <i>{title}</i>
        <p>{content}</p>
    </div>
}