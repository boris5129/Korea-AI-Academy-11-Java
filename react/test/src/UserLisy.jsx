// function UserList() {
//     const users = [
//         {
//             id: 1,
//             username: 'velopert',
//             email: 'public.velopert@gmail.com'
//         },
//         {
//             id: 2,
//             username: 'tseter',
//             email: 'tester@example.com'
//         },
//         {
//             id: 3,
//             username: 'liz',
//             email: 'liz@example.com'
//         }
//     ];
//     return (
//         <div>
//             <div>
//                 <b>{users[0].username}</b> <span>({users[0].email})</span>
//             </div>
//             <div>
//                 <b>{users[1].username}</b> <span>({users[1].email})</span>
//             </div>
//             <div>
//                 <b>{users[2].username}</b> <span>({users[2].email})</span>
//             </div>
//         </div>
//     )
// }

// function User({ user }) {
//     return (
//         <div>
//             <b>{user.username}</b> <span>({user.email})</span>
//         </div>
//     )
// }

// function UserList() {
//     const users = [
//         {
//             id: 1,
//             username: 'velopert',
//             email: 'public.velopert@gmail.com'
//         },
//         {
//             id: 2,
//             username: 'tseter',
//             email: 'tester@example.com'
//         },
//         {
//             id: 3,
//             username: 'liz',
//             email: 'liz@example.com'
//         }
//     ];
//     return (
//         <div>
//             <User user={users[0]} />
//             <User user={users[1]} />
//             <User user={users[2]} />
//         </div>
//     )
// // }

// export default UserList;

function User({ user }) {
    return (
        <div>
            <b>{user.username}</b> <span>({user.email})</span>
        </div>
    )
}

function UserList() {
    const users = [
        {
            id: 1,
            username: 'velopert',
            email: 'public.velopert@gmail.com'
        },
        {
            id: 2,
            username: 'tseter',
            email: 'tester@example.com'
        },
        {
            id: 3,
            username: 'liz',
            email: 'liz@example.com'
        }
    ];
    return (
        <div>
            {users.map(user => (<User user={user} key={user.id} />))}
        </div>
    )
}

export default UserList;
