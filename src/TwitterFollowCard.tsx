import './TwitterFollowCard.css';

interface TwitterFollowCardProps {
    userName: string;
    name: string;
    isFollowing: boolean|null;
}

export function TwitterFollowCard({userName, name, isFollowing}: TwitterFollowCardProps)
{
    const sourceImage = `https://unavatar.io/${userName}`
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
                <button className='tw-followCard-button'>
                    Seguir
                </button>
            </aside>
        </article>

    )
}