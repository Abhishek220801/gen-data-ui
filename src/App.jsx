import { Button, Card, message, Select, Skeleton, Tooltip } from "antd"
import axios from "axios"
import { Copy } from "lucide-react"
import { useEffect, useState } from "react"
axios.defaults.baseURL = "http://localhost:8080"

const App = () => {
  const [loading, setLoading] = useState({
    tones: false,
    category: false,
    dummyData: false
  })

  const [previousTones, setPreviousTones] = useState([]);
  const [previousCategories, setPreviousCategories] = useState([]);
  const [dummyData, setDummyData] = useState(null);
  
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

  const fetchDummyData = async (value) => {
    try {
      setLoading({
        ...loading,
        dummyData: true
      })
      setCategory(value)
      const {data} = await axios.get(`/ai/single-data?category=${category}`)
      setDummyData(data);
    } catch (err) {
      message.error(err.message);
    } finally {
      setLoading({
        ...loading,
        dummyData: false
      })
    }
  }

  const copyData = (data) => {
    try {
      const str = JSON.stringify(data, null, 2);
      navigator.clipboard.writeText(str);
      // setCopiedData(copied)
      message.success("Data copied !")
    } catch (err) {
      console.log("Error copying data:", err.message);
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
              onChange={fetchDummyData}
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

        <Card title="Dummy Data" extra={(dummyData && !loading.dummyData) && <Tooltip title="Copy to clipboard" className="hover:cursor-pointer!" onClick={() => copyData(dummyData)}><Copy className="w-4 h-4"/> </Tooltip>}>
          {
            loading.dummyData ?
            <Skeleton active />
            :
            <pre>
              {dummyData && JSON.stringify(dummyData, null, 2)}
            </pre>
          }
        </Card>
      </div>
    </div>
  )
}

export default App
