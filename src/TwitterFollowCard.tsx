import './TwitterFollowCard.css';
import { useState } from 'react';

interface TwitterFollowCardProps {
    userName: string;
    name: string;
    initialIsFollowing: boolean;
}

export function TwitterFollowCard({userName, name, initialIsFollowing}: TwitterFollowCardProps)
{
    const [isFollowing, setIsFollowing] = useState(initialIsFollowing);

    const handleCheck = () => setIsFollowing(!isFollowing);

    const sourceImage = `https://unavatar.io/${userName}`;
    const text = isFollowing ? 'Siguiendo' : 'Seguir';
    const buttonClassName = isFollowing ?  'tw-followCard-button is-following': 'tw-followCard-button' ;
    return (
        <article className='tw-followCard'>
            <header className='tw-followCard-header'>
                <img src={sourceImage} alt="User Avatar" className='tw-followCard-avatar'/>
                <div className='tw-followCard-info'>
                    <strong>{name}</strong>
                    <span className='tw-followCard-infoUserName'>@{userName}</span>
                </div>
            </header>
            <aside>
                <button className={buttonClassName} onClick={handleCheck}>
                    {text}
                    <span className=''>Stop follow</span>
                </button>
            </aside>
        </article>

    )
}