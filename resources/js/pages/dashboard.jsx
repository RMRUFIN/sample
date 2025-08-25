import Layout from "../layout/layout";

const Dashboard = () => {

    return <>
    
        <Layout>
           <div className="p-5 ">
                <h1 className="text-3xl font-bold text-center mt-10">Welcome to Dashboard</h1>
                 <p className="text-center mt-5">This is the dashboard page of the application.</p>
           </div>
        </Layout>
    </>
}   
Dashboard.Layout = pages => <Layout children={pages} />
export default Dashboard;