import React from 'react';
import './App.css';
import { TwitterFollowCard } from './TwitterFollowCard';

export function App()
{
    const anibulus = { isFollowing: false, userName: "anibulus", name:"Luis Preza" }
    return (
        <>
        <TwitterFollowCard {...anibulus}/>
        <TwitterFollowCard userName="midudev" name="Luis Preza" isFollowing={true}/>
        </>
    )
}