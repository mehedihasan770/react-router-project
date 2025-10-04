import { useLoaderData } from "react-router";
import Card from "../../Components/Card/Card";
import PlantsCatagory from "../../Components/PlantsCatagory/PlantsCatagory";
import axios from "axios";
import { useEffect, useState } from "react";

const Home = () => {
    const {plants} = useLoaderData();

    const [categories, setCategories] = useState([])
    useEffect(() => {
        axios.get('https://openapi.programming-hero.com/api/categories').then(res => setCategories(res.data.categories))
    }, [])

    const [buttonTogol, setButtonTogol] = useState(0)
    const [plantsBycategories, setPlantsBycategories] = useState([])
    const handleButton = id => {
        setButtonTogol(id)
    }
    useEffect(() => {
        if(buttonTogol <= 0){
            return
        }
        axios.get(`https://openapi.programming-hero.com/api/category/${buttonTogol}`).then(res => setPlantsBycategories(res.data.plants))
    }, [buttonTogol])

    return (
        <>
            <PlantsCatagory categories={categories} buttonTogol={buttonTogol} handleButton={handleButton}></PlantsCatagory>
            <div className="grid grid-cols-3 gap-5 py-5">
                {
                    (plantsBycategories.length === 0 ? plants : plantsBycategories).map(plant => <Card key={plant.id} plant={plant}></Card>)
                }
            </div>
        </>
    );
};

export default Home;