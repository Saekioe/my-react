import './Board.css';

export default function Board() {
    return (
        
        <div className="main">
        <div className="div1">
            <p>NOW STEEPING</p>
            <div className="div2">
                <h1>Kenneth's </h1>
                <h1 className="two"><i>Playlist</i></h1>
            </div>
            <div className="div3">
                <h5>Curated by</h5>
                <button className="but1">S. Bacreas</button>
            </div>
            <div className="div4">
                <div className="info"><p className="infoP">12</p><p className="info2">tracks</p></div>
                <div className="info"><p className="infoP">41 min</p><p className="info2">runtime</p></div>
                <div className="info"><p className="infoP">RnB/Alt</p><p className="info2">mood</p></div>
            </div>
            <div className="div5">
            </div>

        </div>
        </div>  
    );
};