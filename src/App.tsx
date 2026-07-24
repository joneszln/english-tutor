import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "@/components/Layout";
import DetailLayout from "@/components/DetailLayout";
import Home from "@/pages/Home";
import Courses from "@/pages/Courses";
import Tutors from "@/pages/Tutors";
import Learning from "@/pages/Learning";
import CourseDetail from "@/pages/CourseDetail";
import CourseLesson from "@/pages/CourseLesson";
import TutorDetail from "@/pages/TutorDetail";
import TutorClass from "@/pages/TutorClass";
import Messages from "@/pages/Messages";
import MessageDetail from "@/pages/MessageDetail";
import WordChallenge from "@/pages/WordChallenge";
import Listening from "@/pages/Listening";
import AITutorSelect from "@/pages/AITutorSelect";
import AIChat from "@/pages/AIChat";
import AICoaching from "@/pages/AICoaching";
import AchievementDetail from "@/pages/AchievementDetail";
import Achievements from "@/pages/Achievements";
import Settings from "@/pages/Settings";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import StudyReport from "@/pages/StudyReport";
import ChangePassword from "@/pages/ChangePassword";
import DailySpeaking from "@/pages/DailySpeaking";
import EditProfile from "@/pages/EditProfile";

export default function App() {
  return (
    <Router>
      <Routes>
        {/* 主 Tab 页（带底部导航） */}
        <Route
          path="/"
          element={
            <Layout>
              <Home />
            </Layout>
          }
        />
        <Route
          path="/courses"
          element={
            <Layout>
              <Courses />
            </Layout>
          }
        />
        <Route
          path="/tutors"
          element={
            <Layout>
              <Tutors />
            </Layout>
          }
        />
        <Route
          path="/learning"
          element={
            <Layout>
              <Learning />
            </Layout>
          }
        />

        {/* 详情页（全屏独立，无底部导航） */}
        <Route
          path="/course/:id"
          element={
            <DetailLayout>
              <CourseDetail />
            </DetailLayout>
          }
        />
        <Route
          path="/course/:id/lesson/:lessonId"
          element={
            <DetailLayout>
              <CourseLesson />
            </DetailLayout>
          }
        />
        <Route
          path="/tutor/:id"
          element={
            <DetailLayout>
              <TutorDetail />
            </DetailLayout>
          }
        />
        <Route
          path="/tutor/:id/class"
          element={
            <DetailLayout>
              <TutorClass />
            </DetailLayout>
          }
        />
        <Route
          path="/messages"
          element={
            <DetailLayout>
              <Messages />
            </DetailLayout>
          }
        />
        <Route
          path="/messages/:id"
          element={
            <DetailLayout>
              <MessageDetail />
            </DetailLayout>
          }
        />
        <Route
          path="/word-challenge"
          element={
            <DetailLayout>
              <WordChallenge />
            </DetailLayout>
          }
        />
        <Route
          path="/listening"
          element={
            <DetailLayout>
              <Listening />
            </DetailLayout>
          }
        />
        <Route
          path="/ai-tutor-select"
          element={
            <DetailLayout>
              <AITutorSelect />
            </DetailLayout>
          }
        />
        <Route
          path="/ai-chat/:tutorId"
          element={
            <DetailLayout>
              <AIChat />
            </DetailLayout>
          }
        />
        <Route
          path="/ai-coaching"
          element={
            <DetailLayout>
              <AICoaching />
            </DetailLayout>
          }
        />
        <Route
          path="/achievements"
          element={
            <DetailLayout>
              <Achievements />
            </DetailLayout>
          }
        />
        <Route
          path="/achievement/:id"
          element={
            <DetailLayout>
              <AchievementDetail />
            </DetailLayout>
          }
        />
        <Route
          path="/settings"
          element={
            <DetailLayout>
              <Settings />
            </DetailLayout>
          }
        />
        <Route
          path="/study-report"
          element={
            <DetailLayout>
              <StudyReport />
            </DetailLayout>
          }
        />
        <Route
          path="/change-password"
          element={
            <DetailLayout>
              <ChangePassword />
            </DetailLayout>
          }
        />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/daily-speaking" element={<DailySpeaking />} />
        <Route path="/edit-profile" element={<EditProfile />} />
      </Routes>
    </Router>
  );
}
