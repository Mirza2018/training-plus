I have  a this type Array,
it is an example
const data.chapters = [
  {
    name: "sccer",
    videos: [
      {title:"vdeo1",thumbnail:"url..",video:"url..."}
      {title:"vdeo2",thumbnail:"url..",video:"url..."}
      {title:"vdeo3",thumbnail:"url..",video:"url..."}
    ]
  },
   {
    name: "foodball",
    videos: [
      {title:"vdeo1",thumbnail:"url..",video:"url..."}
      {title:"vdeo2",thumbnail:"url..",video:"url..."}
      {title:"vdeo3",thumbnail:"url..",video:"url..."}
    ]
  }
]

when i submit Forms to delete some videos and Chapters and i'm getting this type : 
const values.chaptersAll=[
   {
    name: "foodball",
     originalIndex:1,
    videos: [
      {duration: 21.187833, originalVideoIndex:0 , title:"vdeo1",thumbnail:"url..",videoFile:"url..."},
      {duration: 8.68, originalVideoIndex:2 , title:"vdeo3",thumbnail:"url..",videoFile:"url..."}

    ]
  }
]


Here i have to sent it like this:
for delete chapters
deleteChapters = [0]
  for delete videos
deleteVideos= [
    {
      "chapterIndex": 1,
      "videoIndexes": [1]
      },
  
    ]
    
      formData.append("data", JSON.stringify({ workoutData, chapters, deleteChapters, deleteVideos }));
      
      if there is no delete chapter then send like  deleteChapters=[]
      if there is no delete videos then send deleteVideos=[]

when i submit Forms to Edit some video and thumbnail and Chapters  i'm getting this type :
const values.chaptersAll =[
  {
    name: "foodball",
     originalIndex:1,
    videos: [
      {duration: 21.187833, originalVideoIndex:0 , title:"vdeo1",thumbnail:"url..",videoFile:[originFileObj]},
      {duration: 8.68, originalVideoIndex:2 , title:"vdeo3",thumbnail:[originFileObj],videoFile:"url..."}

    ]
}
]




Here i have to send edit video & thumbline like this:
if there was a  "originFileObj" i am sure that that is new upload,


 formData.append("chapter_1_video_0_videoFile", JSON.stringify(values.chaptersAll[1].videos[0].videoFile[0].originFileObj));
formData.append("chapter_1_video_2_thumbnail", JSON.stringify(values.chaptersAll[1].videos[1].thumbnail[0].originFileObj));
 

If there i upload new videos then there will be no "originalVideoIndex", so you have to give new index like this:


formData.append("chapter_1_video_3_thumbnail", JSON.stringify(values.chaptersAll[1].videos[3].thumbnail[0].originFileObj));
formData.append("chapter_1_video_0_videoFile", JSON.stringify(values.chaptersAll[1].videos[3].thumbnail[0].originFileObj));

If there i upload new Chapetr then there will be no "originalVideoIndex", so you have to give new index like this:

formData.append("chapter_2_video_0_thumbnail", JSON.stringify(values.chaptersAll[2].videos[0].thumbnail[0].originFileObj));
formData.append("chapter_2_video_0_videoFile", JSON.stringify(values.chaptersAll[2].videos[0].thumbnail[0].originFileObj));
formData.append("chapter_2_video_1_thumbnail", JSON.stringify(values.chaptersAll[2].videos[1].thumbnail[0].originFileObj));
formData.append("chapter_2_video_1_videoFile", JSON.stringify(values.chaptersAll[2].videos[1].thumbnail[0].originFileObj));





----------------------------------------

  here is getVideoDuration function.


    const getVideoDuration = (videoFile) => {
    return new Promise((resolve, reject) => {
      const video = document.createElement("video");
      video.preload = "metadata";

      // Check if the videoFile is valid and a proper file
      if (!videoFile || !(videoFile instanceof Blob)) {
        reject("Invalid video file");
        return;
      }

      // Handle the file as a Blob or Object URL
      const videoUrl =
        videoFile instanceof Blob ? URL.createObjectURL(videoFile) : videoFile;

      // When the video metadata is loaded, resolve with the duration
      video.onloadedmetadata = function () {
        console.log("Video loaded successfully:", video.duration); // Log the duration
        resolve(video.duration); // Video duration in seconds
      };

      // If the video file cannot be loaded, reject the promise with more information
      video.onerror = function (error) {
        console.error("Error loading video:", error); // Log the error details
        reject(`Error loading video: ${error}`);
      };

      video.src = videoUrl; // Set video source to the file URL or Blob URL
    });
};
  
  here is handleFinish, form submit here
  
    const handleFinish = async (values) => {
      const toastId = toast.loading("Workout is Updateing...");
      try {
        // Prepare workoutData
        const workoutData = {
          title: values.title,
          description: values.description,
          userType: values?.userType,
          skillLevel: values?.skillLevel,
          ageGroup: values?.ageGroup,
          goal: values?.goal,
        };
  
        // Prepare chapters
        const chapters = await Promise.all(
          values.chaptersAll.map(async (chapter, chapterIndex) => {
            const videos = await Promise.all(
              chapter.videos.map(async (video, videoIndex) => {
                let videoDuration = 0;
                try {
                  // Get video duration if videoFile is available
                  if (video.videoFile && video.videoFile[0]) {
                    videoDuration = await getVideoDuration(
                      video.videoFile[0].originFileObj
                    );
                  }
                } catch (error) {
                  console.error(
                    `Error fetching duration for video: ${video.title}`,
                    error
                  );
                  videoDuration = 0; // Fallback to 0 if error occurs
                }
  
                return {
                  videoIndex,
                  title: video.title,
                  duration: videoDuration, // Get the duration
                };
              })
            );
  
            return {
              chapterIndex,
              name: chapter.name,
              videos,
            };
          })
        );
        // console.log("To see chapters", chapters, values.chaptersAll);
  
        // return;
        // Prepare deleteVideos
        const deleteVideos = values.chaptersAll
          .map((chapter, chapterIndex) => ({
            chapterIndex,
            videoIndexes: chapter.videos
              .filter((video) => video.isDeleted)
              .map((video, videoIndex) => videoIndex),
          }))
          .filter((chapter) => chapter.videoIndexes.length > 0);
  
        // Prepare deleteChapters
        const deleteChapters = values.chaptersAll
          .map((chapter, chapterIndex) =>
            chapter.isDeleted ? chapterIndex : null
          )
          .filter((chapterIndex) => chapterIndex !== null);
  
        // Construct form data
        const formData = new FormData();

  
  
  
  
        formData.append("data", JSON.stringify({ workoutData, chapters }));
        formData.append("deleteVideos", JSON.stringify(deleteVideos));
        formData.append("deleteChapters", JSON.stringify(deleteChapters));
  
        // Append Image
        if (values.thumbnail[0].originFileObj) {
          formData.append("thumbnail", values.thumbnail[0].originFileObj);
            console.log("Ok Picture");
        }
  
        //Append Video
        if (values?.previewVideo[0].originFileObj) {
          formData.append("previewVideo", values.previewVideo[0].originFileObj);
          console.log("Ok video");
        }
  
        values.chaptersAll.forEach((chapter, chapterIndex) => {
          chapter.videos.forEach((video, videoIndex) => {
            if (video.thumbnail) {
              formData.append(
                `chapter_${chapterIndex}_video_${videoIndex}_thumbnail`,
                video.thumbnail[0].originFileObj
              );
            }
            if (video.videoFile) {
              formData.append(
                `chapter_${chapterIndex}_video_${videoIndex}_videoFile`,
                video.videoFile[0].originFileObj
              );
            }
          });
        });

  
        // Submit the form data
        const response = await workoutEdit({ id: data._id, data: formData });
        if (response.error) {
          toast.error("Failed to update workout", {
            id: toastId,
            document: 2000,
          });
          setIsEdit(false);
        } else {
          toast.success("Workout updated successfully", {
            id: toastId,
            document: 2000,
          });
          setIsEdit(false);
        }
      } catch (error) {
        toast.error("An error occurred while updating the workout", {
          id: toastId,
          document: 2000,
        });
        console.log(error);
        setIsEdit(false);
      }
};
    

----------------------------


and please ad video duration when i upload new video .
please make this for me...