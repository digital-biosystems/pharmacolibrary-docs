<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;C10A&quot;,&quot;href&quot;:&quot;atc/C10A.md&quot;},{&quot;label&quot;:&quot;pitavastatin&quot;}]"></div>

# pitavastatin

- **generic name:** pitavastatin
- **ATC codes:** `C10AA08`, `C10BA13`
- **DrugBank:** [DB08860](https://go.drugbank.com/drugs/DB08860) · **PubChem:** [CID 5282452](https://pubchem.ncbi.nlm.nih.gov/compound/5282452)
- **molar mass:** 421.4608 g/mol (C25H24FNO4) — DrugBank
- **groups:** approved, investigational

## About

Pitavastatin is a statin, an HMG-CoA reductase inhibitor used to lower blood cholesterol and treat lipid disorders. It is given orally as a tablet.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q412677](https://www.wikidata.org/wiki/Q412677), [Wikipedia](https://en.wikipedia.org/wiki/Pitavastatin?oldid=1334235016) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## popPK records

_not available_

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 06:51 | 0:00 | 0/0/0 | 0/0/0 | 0/0/0 | 1,388/83 | einfracz / qwen3.8-27b | 22 | 4/6 | 10/0 | 0 |

## Coverage

- **PubMed hits:** 16 matched, 15 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Leimar_2024_PAGE.pdf` | Maja Leimar et al., Predicting in vivo disposition of OATP…, PAGE (2024) | popPK | 8 |  |  | The paper reports a PK study for pitavastatin in rats, but the specific numeric disposition parameters (CL, V, etc.) are not listed in the provided abstract or text, being only implied by the PBPK modeling of the plasma profiles. |

<sub>queue written 2026-12-07 06:51 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ali_2023 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of calcium channel blocking activity in rabbit aortic strips, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Bytautaite_2020 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of anticancer activity (cell viability, migration) and does not report pharmacokinetic parameters such as clearance or volume of distribution. |
| popPK | Dong_2024 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of adefovir, with pitavastatin serving only as a co-administered probe drug in a cocktail study. |
| popPK | Grandjean_2014 | irrelevant | 2 | 0 | The study is an in vitro mechanistic analysis of hepatocyte uptake, not a pharmacokinetic study reporting quantitative disposition parameters (CL, V, etc.) for the drug in vivo. |
| popPK | Hahn_2020 | irrelevant | 0 | 0 | The study is an in-vitro pharmacodynamic evaluation of pitavastatin's anti-amoebic activity against Naegleria fowleri and does not report any pharmacokinetic parameters. |
| popPK | Hahn_2020_2 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of pitavastatin's anti-amebic activity, not a pharmacokinetic study, and the only PK values mentioned are general literature references rather than original data. |
| popPK | Hanai_2015 | irrelevant | 0 | 0 | The study is a clinical observational cohort examining the effect of statins on kidney function (eGFR) and does not report any pharmacokinetic parameters (CL, V, ka, etc.) for pitavastatin. |
| popPK | Kakara_2014 | irrelevant | 0 | 0 | The study is a population pharmacodynamic (PPD) analysis of LDL-cholesterol lowering effects, not a pharmacokinetic study, and does not report PK parameters (CL, V, ka) for pitavastatin. |
| popPK | Leimar_2024_PAGE | relevant | 8 | 2 | The paper reports a PK study for pitavastatin in rats, but the specific numeric disposition parameters (CL, V, etc.) are not listed in the provided abstract or text, being only implied by the PBPK modeling of the plasma profiles. |
| popPK | Ménochet_2012 | irrelevant | 2 | 2 | The study is an in-vitro mechanistic modeling of hepatic uptake in rat hepatocytes, not a population pharmacokinetic study reporting systemic disposition parameters (CL, V, t1/2) for pitavastatin. |
| popPK | Ménochet_2012_2 | irrelevant | 2 | 3 | The study is an in-vitro mechanistic investigation of OATP uptake kinetics in hepatocytes, not a population pharmacokinetic study reporting in-vivo disposition parameters (CL, V, t1/2) for pitavastatin. |
| popPK | Poirier_2008 | irrelevant | 1 | 0 | The study is an in vitro mechanistic modeling paper focused on transporter kinetics (Vmax, Km) rather than in vivo population pharmacokinetic parameters (CL, V, t1/2) for pitavastatin. |
| popPK | Umbleja_2026 | irrelevant | 0 | 0 | The study reports lipid outcomes and cardiovascular event risks, not pharmacokinetic parameters (CL, V, ka, etc.) for pitavastatin. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpitavastatin%5D&amp;body=Drug%3A%20pitavastatin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_pitavastatin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
