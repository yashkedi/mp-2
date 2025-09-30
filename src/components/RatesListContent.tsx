import {useState, useEffect} from "react";
import type {RateRow, CurrenciesResponse, LatestResponse} from "../types";
import RatesPreview from "./RatesPreview";
import styled from "styled-components";

const ParentDiv = styled.div`
    width: 80vw;
    margin: auto;
    padding: 1%;
    border: 5px #cca43b solid;
    background-color: #28282B;
    color: #cca43b;
`;

const Controls = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    margin-bottom: 1%;
    margin-top: 1%;
`;

const ControlGroup = styled.label`
    display: flex;
    align-items: center;
`;

const NumberInput = styled.input`
    width: 10vw;
`;

const Select = styled.select`
    width: 10vw;
`;

const List = styled.div`
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
`;

const BASE_OPTIONS = ["USD", "EUR", "GBP", "CHF", "JPY", "AUD", "CAD", "INR"];

export default function RatesListContent() {
    const [numCurrencies, setNumCurrencies] = useState(12);
    const [base, setBase] = useState("USD");
    const [rows, setRows] = useState<RateRow[]>([]);

    useEffect(() => {
        async function getRates() {
            //Fetch the full list of available currencies and their names
            // Example: { "USD": "US Dollar", "INR": "Indian Rupee", ... }
            const namesRes = await fetch(
                "https://api.frankfurter.dev/v1/currencies",
            );
            const names: CurrenciesResponse = await namesRes.json();

            //Fetch the latest exchange rates based on the currently selected base currency
            //// Example: if base = "USD", returns conversion rates from USD → other currencies
            const latestRes = await fetch(
                `https://api.frankfurter.dev/v1/latest?base=${base}`
            );
            const latest: LatestResponse = await latestRes.json();

            // Convert the API's rates object into an array of objects that match our RateRow type
            // Each RateRow will contain: code, name, rate, base
            // This format makes it easy to render the data using .map()
            const data: RateRow[] = Object.entries(latest.rates).map(([code, rate]) => {
                return {
                    code: code,
                    name: names[code] ?? code,
                    rate: rate,
                    base: latest.base,
                };
            });
            //Limit the number of displayed currencies based on user input
            setRows(data.slice(0, numCurrencies));
        }

        getRates().catch((e) => console.error(e));

    }, [base, numCurrencies]);


    return (
        <ParentDiv>
            <h2>Exchange Rates</h2>

            <Controls>
                <ControlGroup>
                    Number of currencies:
                    <NumberInput
                        type="number"
                        min={1}
                        value={numCurrencies}
                        onChange={(e) => setNumCurrencies(Number(e.target.value))}
                    />
                </ControlGroup>

                <ControlGroup>
                    Base:
                    <Select
                        value={base}
                        onChange={(e) => setBase(e.target.value)}
                    >
                        {BASE_OPTIONS.map((c) => (
                            <option key={c} value={c}>
                                {c}
                            </option>
                        ))}
                    </Select>
                </ControlGroup>
            </Controls>


            <List>
                {rows.map((r) => (
                    <RatesPreview key={r.code} row={r}/>
                ))}
            </List>

            <footer>
                Data: frankfurter.dev · Updated daily ~16:00 CET · Base: {base}
            </footer>
        </ParentDiv>
    );
}
