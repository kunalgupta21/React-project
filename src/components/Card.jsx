import './Card.css';
const Card = ({brandLogo,companyName,datePosted,post,tag1,tag2,pay,location}) => {
    
    return (
        <div className='card'>
            <div className="top">
                <img src={brandLogo} alt="yyyy" />
                <button>Save</button>
            </div>
            <div className="center">
                <h3>{companyName}</h3>
                <h5>{datePosted}</h5>
            </div>
            <div className="post">
                <h2>{post}</h2>
            </div>
                <div className="tags">
                    <h4>{tag1}</h4>
                    <h4>{tag2}</h4>
                </div>
                <hr />
            <div className="bottom">
                <div>

                    <h3>{pay}</h3>
                    <p>{location}</p>
                </div>
                <button>Apply Now</button>
            </div>

        </div>
    )
}

export default Card
