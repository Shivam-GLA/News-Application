import { Component } from 'react'


import NewsItem from './NewsItem'
import Spinner from './Spinner';
import InfiniteScroll from "react-infinite-scroll-component";

class News extends Component {

    capitalFirst = (word) => {
        return word.charAt(0).toUpperCase() + word.slice(1);
    }

    constructor(props) {
        super(props);
        this.state = {
            articles: [],
            loading: false,
            page: 1,
            totalResults: 0
        }
        document.title = `${this.capitalFirst(this.props.category)} - NewsGolu`;
    }

    updateNews = async () => {
        this.props.setProgress(10);
        const url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=${this.props.apiKey}&page=${this.state.page}&pageSize=${this.props.pageSize}`;
        this.setState({
            loading: true
        })
        let data = await fetch(url);
        this.props.setProgress(30);
        let parseData = await data.json();
        this.props.setProgress(70);
        this.setState({
            articles: parseData.articles,
            totalResults: parseData.totalResults,
            loading: false
        })
        this.props.setProgress(100);
    }

    async componentDidMount() {
        // let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=1ac8b94cb6104322bc4465a425e740c6&page=${this.state.page}&pageSize=${this.props.pageSize}`;
        // this.setState({
        //     loading: true
        // })
        // let data = await fetch(url);
        // let parseData = await data.json();
        // this.setState({
        //     articles: parseData.articles,
        //     totalResults: parseData.totalResults,
        //     loading: false
        // })
        this.updateNews();
    }

    /* handlePrevClick = async () => {
         // console.log('Previous');
         // let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=1ac8b94cb6104322bc4465a425e740c6&page=${this.state.page - 1}&pageSize=${this.props.pageSize}`;
         // this.setState({
         //     loading: true
         // })
         // let data = await fetch(url);
         // let parseData = await data.json();
         // this.setState({
         //     articles: parseData.articles,
         //     page: this.state.page - 1,
         //     loading: false
         // })
         this.setState({
             page: this.state.page - 1
         });
         this.updateNews();
     }*/

    /*handleNextClick = async () => {
        // console.log('Next');
        // if (!(this.state.page + 1 > Math.ceil(this.state.totalResults / this.props.pageSize))) {
        //     let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=1ac8b94cb6104322bc4465a425e740c6&page=${this.state.page + 1}&pageSize=${this.props.pageSize}`;
        //     this.setState({
        //         loading: true
        //     })
        //     let data = await fetch(url);
        //     let parseData = await data.json();
        //     this.setState({
        //         articles: parseData.articles,
        //         page: this.state.page + 1,
        //         loading: false
        //     })
        // }
        if (!(this.state.page + 1 > Math.ceil(this.state.totalResults / this.props.pageSize))) {
            this.setState({
                page: this.state.page + 1
            });
            this.updateNews();
        }
    }*/

    fetchMoreData = async () => {
        this.props.setProgress(10);
        const url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=${this.props.apiKey}&page=${this.state.page + 1}&pageSize=${this.props.pageSize}`;
        this.setState({
            page: this.state.page + 1
        })
        // this.setState({
        //     loading: true
        // })
        let data = await fetch(url);
        this.props.setProgress(30);
        let parseData = await data.json();
        this.props.setProgress(70);
        this.setState({
            articles: this.state.articles.concat(parseData.articles),
            totalResults: parseData.totalResults,
            loading: false
        })
        this.props.setProgress(100);
    };

    render() {
        return (
            <>
                <div className="container my-3">
                    <h1 className='text-center' style={{ margin: '15px 0', marginTop: '80px' }}>NewsApp - Top {this.capitalFirst(this.props.category)} Headlines </h1>
                    {this.state.loading && <Spinner />}
                    <InfiniteScroll
                        dataLength={this.state.articles.length}
                        next={this.fetchMoreData}
                        hasMore={this.state.articles.length !== this.state.totalResults}
                        loader={<Spinner />}
                    >
                        <div className="container">
                            <div className="row">
                                {this.state.articles.map((element) => {
                                    return (<div className="col-md-4" key={element.url}>
                                        <NewsItem title={element.title ? element.title.slice(0, 45) : ''} description={element.description ? element.description.slice(0, 88) : ''} imageUrl={element.urlToImage} newsUrl={element.url} author={element.author} date={element.publishedAt} source={element.source.name} />
                                    </div>)
                                })}
                            </div>
                        </div>
                    </InfiniteScroll>
                    {/* <div className="container d-flex justify-content-between">
                        <button type="button" disabled={this.state.page <= 1} className="btn btn-dark" onClick={this.handlePrevClick}> &larr; Previous</button>
                        <button type="button" disabled={this.state.page + 1 > Math.ceil(this.state.totalResults / this.props.pageSize)} className="btn btn-dark" onClick={this.handleNextClick}> Next &rarr; </button>
                    </div> */}
                </div>
            </>
        )
    }
}

export default News
