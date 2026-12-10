
import { Routes, Route, Outlet, Navigate } from "react-router-dom";
import Header from "./componants/Header";
import Footer from "./componants/Footer";
import Login from "./componants/Login";
import Signup from "./componants/signupCopmonants/Signup";
import Client from "./componants/signupCopmonants/Client";
import Doctor from "./componants/signupCopmonants/Doctor";
import NotFound from "./componants/NotFound";
import AdminArea from "./componants/admin/AdminArea";
import DoctorsList from "./componants/admin/DoctorsList";
import DoctorDetails from "./componants/admin/DoctorDetails";
import Reports from "./componants/admin/Reports";
import JoinRequests from "./componants/admin/JoinRequests";

import Home from "./componants/Home/Home.jsx"

// Layout الموقع العادي (Header + Footer)
const PublicLayout = () => (
	<div className="min-h-screen flex flex-col">
		<Header />
		<div className="flex-1 pt-20">
			<Outlet />
		</div>
		<Footer />
	</div>
);

const Soon = ({ title }) => <h1 className="text-2xl font-bold">{title}</h1>;

const App = () => {
	return (
		<Routes>
			<Route element={<PublicLayout />}>
				<Route path="/" element={<Home/>} />
				<Route path="/login" element={<Login/>} />
				<Route path="/signup" element={<Signup/>} />
				<Route path="/signup/doctor" element={<Doctor/>} />
				<Route path="/signup/client" element={<Client/>} />
				<Route path="*" element={<NotFound/>} />
			</Route>

			{/* /admin محمية بتسجيل دخول الإدارة، والبيانات بتيجي من الـ API */}
			<Route path="/admin" element={<AdminArea />}>
				<Route index element={<Navigate to="doctors" replace />} />
				<Route path="doctors" element={<DoctorsList />} />
				<Route path="doctors/:id" element={<DoctorDetails />} />
				<Route path="requests" element={<JoinRequests />} />
				<Route path="reports" element={<Reports />} />
				<Route path="settings" element={<Soon title="الإعدادات" />} />
			</Route>
		</Routes>
	);
};

export default App;
