import React from 'react';
import './App.css';
import { TwitterFollowCard } from './TwitterFollowCard';

export function App()
{
    const userList = [
        {
            userName: "midudev",
            name: "Midudev",
            isFollowing: true
        },
        {
            userName: "anibulus",
            name: "Luis Preza",
            isFollowing: false
        },
        {
            userName: "cr7",
            name: "Eduardo",
            isFollowing: true
        }
    ];
    return (
        <section className='App'>
        {
            userList.map(function (item) { 
                return (
                <TwitterFollowCard key={item.userName} userName={item.userName} name={item.name} initialIsFollowing={item.isFollowing}/>
                );
            })
        }
        </section>
    )
}