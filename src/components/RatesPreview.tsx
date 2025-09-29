import styled from "styled-components";
import type {RateRow} from "../types.ts"


const RateCard = styled.div`
    margin: 1%;
    padding: 1%;
    width: 40%;
    color: #28282B;
    border: 3px solid white;
    background-color: #cca43b;
`
export default function RatesPreview({row}: { row: RateRow }) {
    return (

            <RateCard>
                <h2>
                    {row.name}
                </h2>
                <h3>
                    {row.code}
                </h3>
                <p>
                    <strong>Rate:</strong> {row.rate} <em>per 1 {row.base}</em>
                </p>
            </RateCard>
    );
}