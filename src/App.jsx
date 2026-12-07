
import { useState } from "react";
import { Routes, Route, Outlet, Navigate } from "react-router-dom";
import Header from "./componants/Header";
import Footer from "./componants/Footer";
import Login from "./componants/Login";
import Signup from "./componants/signupCopmonants/Signup";
import Client from "./componants/signupCopmonants/Client";
import Doctor from "./componants/signupCopmonants/Doctor";
import NotFound from "./componants/NotFound";
import AdminLayout from "./componants/admin/AdminLayout";
import DoctorsList from "./componants/admin/DoctorsList";
import DoctorDetails from "./componants/admin/DoctorDetails";
import { initialDoctors } from "./data/doctors";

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
	// بيانات تجريبية للداشبورد — هتتبدل بـ API بعدين
	const [doctors, setDoctors] = useState(initialDoctors);
	const setStatus = (id, status) =>
		setDoctors((list) => list.map((d) => (d.id === id ? { ...d, status } : d)));

	return (
		<Routes>
			<Route element={<PublicLayout />}>
				<Route path="/" element={<div>Home</div>} />
				<Route path="/login" element={<Login/>} />
				<Route path="/signup" element={<Signup/>} />
				<Route path="/signup/doctor" element={<Doctor/>} />
				<Route path="/signup/client" element={<Client/>} />
				<Route path="*" element={<NotFound/>} />
			</Route>

			<Route path="/admin" element={<AdminLayout doctors={doctors} setStatus={setStatus} />}>
				<Route index element={<Navigate to="doctors" replace />} />
				<Route path="doctors" element={<DoctorsList />} />
				<Route path="doctors/:id" element={<DoctorDetails />} />
				<Route path="requests" element={<Soon title="طلبات الانضمام" />} />
				<Route path="reports" element={<Soon title="التقارير" />} />
				<Route path="settings" element={<Soon title="الإعدادات" />} />
			</Route>
		</Routes>
	);
};

export default App;
