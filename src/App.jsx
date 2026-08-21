import { Button, Card, message, Select, Skeleton } from "antd"
import axios from "axios"
import { useEffect, useState } from "react"
axios.defaults.baseURL = "http://localhost:8080"

const App = () => {
  const [loading, setLoading] = useState({
    tones: false,
    category: false
  })

  const [previousTones, setPreviousTones] = useState([]);
  const [previousCategories, setPreviousCategories] = useState([]);
  
  const [tone, setTone] = useState("")
  const [tones, setTones] = useState([]);

  const [category, setCategory] = useState("")
  const [categories, setCategories] = useState([]);

  const fetchTones = async () => {
    try {
      setLoading({
        ...loading,
        tones: true
      })
      const {data} = await axios.post("/ai/tones", {previousTones})
      const options = data.map((tone) => ({label: tone, value: tone}))
      setPreviousTones([...previousTones, ...data]);
      setTones(options);
      setTone(data[0])
    } catch (err) {
      message.error(err.message)
    } finally {
      setLoading({
        ...loading,
        tones: false
      })
    }
  }

  const fetchCategories = async () => {
    try {
      setLoading({
        ...loading,
        category: true
      })
      const {data} = await axios.post("/ai/category", {previousCategory: previousCategories})
      const options = data.map((category) => ({label: category, value: category}));
      setCategories(options);
      setCategory(data[0]);
      setPreviousCategories([...previousCategories, ...data]);
    } catch (err) {
      message.error(err.message);
    } finally {
      setLoading({
        ...loading,
        category: false
      })
    }
  }

  // Fetch tones
  useEffect(() => {
    fetchTones()
  }, []);

  // Fetch categories
  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <div className="bg-gray-200 min-h-screen py-12">
      <div className="bg-white p-8 rounded-xl mx-auto w-7/12 flex flex-col gap-8">
        <h1>Data AI</h1>
        <Card title="AI Tones" hoverable>
          {
            loading.tones ?
            <Skeleton active />
            :
            <Select 
              size="large"
              className="w-full"
              options={tones}
              value={tone}
              onChange={(value) => setTone(value)}
              showSearch
              popupRender={(dropdownmenu) => (
                <>
                  {dropdownmenu}
                  <div className="p-2 text-sm">
                    <Button type="primary" onClick={fetchTones}>Re-Generate</Button>
                  </div>
                </>
              )}
            />
          }
        </Card>

        <Card title="Dummy Data Generator" hoverable>
          {
            loading.category ?
            <Skeleton active />
            :
            <Select 
              size="large"
              className="w-full"
              options={categories}
              value={category}
              onChange={(value) => setCategory(value)}
              showSearch
              popupRender={(dropdownmenu) => (
                <>
                  {dropdownmenu}
                  <div className="p-2 text-sm">
                    <Button type="primary" onClick={fetchCategories}>Re-Generate</Button>
                  </div>
                </>
              )}
            />
          }
        </Card>

        <Card title="Dummy Data" hoverable>
          {
            loading.category ?
            <Skeleton active />
            :
            <Select 
              size="large"
              className="w-full"
              options={previousCategories.map((category) => ({value: category, label: category}))}
              value={category}
              onChange={(value) => setCategory(value)}
              showSearch
              popupRender={(dropdownmenu) => (
                <>
                  {dropdownmenu}
                  <div className="p-2 text-sm">
                    <Button type="primary" onClick={fetchCategories}>Re-Generate</Button>
                  </div>
                </>
              )}
            />
          }
        </Card>
      </div>
    </div>
  )
}

export default App
