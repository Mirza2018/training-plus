import { tagTypes } from "../tagTypes";
import { baseApi } from "./baseApi";

export const adminApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    // candidateList: build.query({
    //   query: (params) => ({
    //     url: `/candidate`,
    //     method: "GET",
    //     params,
    //   }),
    //   providesTags: [tagTypes.candidate],
    // }),
    // candidateCreate: build.mutation({
    //   query: (data) => {
    //     console.log(data);
    //     return {
    //       url: `/candidate/create`,
    //       method: "POST",
    //       body: data,
    //     };
    //   },
    //   invalidatesTags: [tagTypes.candidate],
    // }),
    // candidateEdit: build.mutation({
    //   query: (data) => {
    //     console.log(data);
    //     // return;
    //     return {
    //       url: `/candidate/update/${data.id}`,
    //       method: "PATCH",
    //       body: data.data,
    //     };
    //   },
    //   invalidatesTags: [tagTypes.candidate],
    // }),
    // candidateDelete: build.mutation({
    //   query: (id) => {
    //     console.log(id);
    //     // return;
    //     return {
    //       url: `/candidate/${id}`,
    //       method: "DELETE",
    //     };
    //   },
    //   invalidatesTags: [tagTypes.candidate],
    // }),

    ///Workout
    workoutList: build.query({
      query: (params) => ({
        url: `/workout/workout-group`,
        method: "GET",
        params,
      }),
      providesTags: [tagTypes.workout],
    }),
    workoutDetails: build.query({
      query: (params) => ({
        url: `/workout/by-sportsId/${params.id}`,
        method: "GET",
        params,
      }),
      providesTags: [tagTypes.workout],
    }),

    workoutCreate: build.mutation({
      query: (data) => {
        console.log(data);
        return {
          url: `/workout/add`,
          method: "POST",
          body: data,
        };
      },
      invalidatesTags: [tagTypes.workout],
    }),

    workoutEdit: build.mutation({
      query: (data) => {
        console.log("okok", data);
        return {
          url: `/workout/edit-workout/${data.id}`,
          method: "PUT",
          body: data.data,
        };
      },
      invalidatesTags: [tagTypes.workout],
    }),
    workoutSingleDelete: build.mutation({
      query: (id) => {
        return {
          url: `/workout/delete-workout/${id}`,
          method: "DELETE",
        };
      },
      invalidatesTags: [tagTypes.workout],
    }),
    workoutAllDelete: build.mutation({
      query: (id) => {
        return {
          url: `/workout/delete-sportsId/${id}`,
          method: "DELETE",
        };
      },
      invalidatesTags: [tagTypes.workout],
    }),

    //category
    categoryList: build.query({
      query: (params) => ({
        url: `/category/all`,
        method: "GET",
        params,
      }),
      providesTags: [tagTypes.category],
    }),

    //All Users
    allUsers: build.query({
      query: (params) => ({
        url: `users/all`,
        method: "GET",
        params,
      }),
      providesTags: [tagTypes.users],
    }),
    usersBan: build.mutation({
      query: (id) => {
        return {
          url: `/users/ban/${id}`,
          method: "PUT",
        };
      },
      invalidatesTags: [tagTypes.users],
    }),
    usersUnban: build.mutation({
      query: (id) => {
        return {
          url: `/users/unban/${id}`,
          method: "PUT",
        };
      },
      invalidatesTags: [tagTypes.users],
    }),

    ///challenge/all

    allChallenge: build.query({
      query: (params) => ({
        url: `/challenge/all`,
        method: "GET",
        params,
      }),
      providesTags: [tagTypes.challenge],
    }),

    //end
  }),
});

export const {
  useWorkoutListQuery,
  useCategoryListQuery,
  useWorkoutCreateMutation,
  useWorkoutDetailsQuery,
  useWorkoutEditMutation,
  useWorkoutAllDeleteMutation,
  useWorkoutSingleDeleteMutation,
  //users
  useAllUsersQuery,
  useUsersBanMutation,
  useUsersUnbanMutation,
  useAllChallengeQuery
} = adminApi;
