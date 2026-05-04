import { Button } from "@chakra-ui/react";
import { Component } from "react";

class NewsItem extends Component {
    render() {
        const { title, description, imageUrl, newsUrl, author, date, source } = this.props;
        return (
            <>
                <div className="my-3">
                    <div className="card">
                        <div style={{ display: 'flex', justifyContent: 'flex-end', position: 'absolute', right: '0' }}>
                            <span className="badge rounded-pill bg-danger">{source}</span>
                        </div>
                        <img src={!imageUrl ? 'https://www.shutterstock.com/image-vector/breaking-news-sign-on-globe-260nw-2622724293.jpg' : imageUrl} className="card-img-top" alt="...noImg" />
                        <div className="card-body">
                            <h5 className="card-title">{title}...</h5>
                            <p className="card-text">{description}...</p>
                            <p className="card-text"><small className="text-body-secondary">By {!author ? 'unknown' : author} on {new Date(date).toGMTString()} </small></p>
                            <a href={newsUrl} target="_blank" className="btn btn-sm btn-dark">Read More</a>
                        </div>
                    </div>
                </div>
            </>
        )
    }
}

export default NewsItem