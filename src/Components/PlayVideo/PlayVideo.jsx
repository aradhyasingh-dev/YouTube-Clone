import React, { useEffect, useState } from "react";
import "./PlayVideo.css";
import like from "../../assets/like.png";
import dislike from "../../assets/dislike.png";
import share from "../../assets/share.png";
import save from "../../assets/save.png";
import user_profile from "../../assets/user_profile.jpg";
import { API_KEY, value_converter } from "../../data";
import moment from "moment";
import { useParams } from "react-router-dom";

function PlayVideo() {
  const { videoId } = useParams();

  const [apiData, setApiData] = useState(null);
  const [channelData, setChannelData] = useState(null);
  const [commentData, setCommentData] = useState([]);

  // fetching video data
  const fetchVideoData = async () => {
    const videoDetails_url = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet,contentDetails,statistics&id=${videoId}&key=${API_KEY}`;

    await fetch(videoDetails_url)
      .then((res) => res.json())
      .then((data) => {
        setApiData(data.items[0]);
      });
  };

  // fetching channel data
  const fetchChannelData = async () => {
    if (!apiData?.snippet?.channelId) return;

    const channelData_url = `https://youtube.googleapis.com/youtube/v3/channels?part=snippet,statistics&id=${apiData.snippet.channelId}&key=${API_KEY}`;

    await fetch(channelData_url)
      .then((res) => res.json())
      .then((data) => {
        setChannelData(data.items[0]);
      });
  };

  // fetching comment data
  const fetchCommentData = async () => {
    const comment_url = `https://youtube.googleapis.com/youtube/v3/commentThreads?part=snippet&videoId=${videoId}&maxResults=50&key=${API_KEY}`;

    await fetch(comment_url)
      .then((res) => res.json())
      .then((data) => {
        setCommentData(data.items || []);
      });
  };

  useEffect(() => {
    fetchVideoData();
    fetchCommentData();
  }, [videoId]);

  useEffect(() => {
    fetchChannelData();
  }, [apiData]);

  return (
    <div className="play-video">
      <iframe
        src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
        allowFullScreen
        title="video"
      ></iframe>

      <h3>{apiData?.snippet?.title || "Loading..."}</h3>

      <div className="play-video-info">
        <p>
          {value_converter(apiData?.statistics?.viewCount || 0)} views •{" "}
          {apiData?.snippet?.publishedAt
            ? moment(apiData.snippet.publishedAt).fromNow()
            : ""}
        </p>

        <div>
          <span>
            <img src={like} alt="" />
            {value_converter(apiData?.statistics?.likeCount || 0)}
          </span>
          <span>
            <img src={dislike} alt="" />
          </span>
          <span>
            <img src={share} alt="" /> Share
          </span>
          <span>
            <img src={save} alt="" /> Save
          </span>
        </div>
      </div>

      <hr />

      <div className="publisher">
        <img
          src={channelData?.snippet?.thumbnails?.default?.url || user_profile}
          alt=""
        />
        <div>
          <p>{apiData?.snippet?.channelTitle}</p>
          <span>
            {value_converter(channelData?.statistics?.subscriberCount || 0)}{" "}
            Subscribers
          </span>
        </div>
        <button>Subscribe</button>
      </div>

      <div className="vid-description">
        <p>{apiData?.snippet?.description?.slice(0, 250)}</p>

        <hr />
        <h4>
          {value_converter(apiData?.statistics?.commentCount || 0)} comments
        </h4>

        {commentData.map((item, index) => (
          <div className="comment" key={index}>
            <img
              src={
                item?.snippet?.topLevelComment?.snippet
                  ?.authorProfileImageUrl || user_profile
              }
              alt=""
            />
            <div>
              <h3>
                {item?.snippet?.topLevelComment?.snippet?.authorDisplayName}
                <span>
                  {moment(
                    item?.snippet?.topLevelComment?.snippet?.publishedAt,
                  ).fromNow()}
                </span>
              </h3>
              <p>{item?.snippet?.topLevelComment?.snippet?.textDisplay}</p>
              <div className="comment-action">
                <img src={like} alt="" />
                <span>
                  {value_converter(
                    item?.snippet?.topLevelComment?.snippet?.likeCount || 0,
                  )}
                </span>
                <img src={dislike} alt="" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PlayVideo;
