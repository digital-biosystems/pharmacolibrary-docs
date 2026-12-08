<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J05A&quot;,&quot;href&quot;:&quot;atc/J05A.md&quot;},{&quot;label&quot;:&quot;telaprevir&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Telaprevir_Choi2016_reference&quot;,&quot;label&quot;:&quot;Choi_2016_ACoP_2_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_telaprevir/Telaprevir_Choi2016_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

# telaprevir

- **generic name:** telaprevir
- **ATC codes:** `J05AP02`
- **DrugBank:** [DB05521](https://go.drugbank.com/drugs/DB05521) · **PubChem:** [CID 3010818](https://pubchem.ncbi.nlm.nih.gov/compound/3010818)
- **molar mass:** 679.8493 g/mol (C36H53N7O6) — DrugBank
- **groups:** approved, withdrawn

## About

Telaprevir is an antiviral drug classified as a protease inhibitor, used primarily for the treatment of hepatitis C. It is administered orally as a tablet. The drug is no longer used and has been withdrawn from the market.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q408557](https://www.wikidata.org/wiki/Q408557), [Wikipedia](https://en.wikipedia.org/wiki/Telaprevir?oldid=1356684951) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| telaprevir | parent | 679.849 | C36H53N7O6 | DrugBank | [3010818](https://pubchem.ncbi.nlm.nih.gov/compound/3010818) | Choi_2016_ACoP_2 |

## Start here

> **Choi_2016_ACoP_2_reference** — <span class="pk-badge pk-badge--blue">Simulated</span> healthy Korean and Japanese subjects, n = 42. [Run it in the simulator](drugs/drug_telaprevir/Telaprevir_Choi2016_reference.md?tab=Simulation) · [record](drugs/drug_telaprevir/Telaprevir_Choi2016_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Simulated" data-sim="yes"></span><span class="pk-badge pk-badge--blue">Simulated</span> | [Choi_2016_ACoP_2_reference](drugs/drug_telaprevir/Telaprevir_Choi2016_reference.md) | ▶ model + simulator | 1-compartment, oral | 4 | Yewon Choi et al., A population Pharmacokinetic Analysis o… (2016) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 0.00).">in vitro</span> | [Gammeltoft_2021_residual_infectivity](drugs/drug_telaprevir/pd_Gammeltoft_2021_residual_infectivity.md) | SARS-CoV-2 spike protein positive cells ← telaprevir · direct sigmoid Emax (Hill) effect | — | Gammeltoft KA et al., Hepatitis C Virus Protease Inhibitors S…, Antimicrobial agents and ch… (2021) | [10.1128/AAC.02680-20](https://doi.org/10.1128/AAC.02680-20) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 0.00).">in vitro</span> | [Gammeltoft_2021_viability](drugs/drug_telaprevir/pd_Gammeltoft_2021_viability.md) | Cell viability ← telaprevir · direct sigmoid Emax (Hill) effect | — | Gammeltoft KA et al., Hepatitis C Virus Protease Inhibitors S…, Antimicrobial agents and ch… (2021) | [10.1128/AAC.02680-20](https://doi.org/10.1128/AAC.02680-20) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Laouénan_2014_VL](drugs/drug_telaprevir/pd_Laou_nan_2014_VL.md) | HCV RNA viral load (viral kinetic response under triple therapy) ← telaprevir · direct Emax (saturable) effect | — | Laouénan C et al., Using pharmacokinetic and viral kinetic…, Antimicrobial agents and ch… (2014) | [10.1128/AAC.02611-14](https://doi.org/10.1128/AAC.02611-14) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=telaprevir).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` inhibitor/substrate, `SLCO2B1` inhibitor | DrugBank actor |
| distribution | blood | `ALB` substrate, `ORM1` substrate | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` inhibitor/substrate | DrugBank actor |
| distribution | placenta | `ABCB1` inhibitor/substrate | DrugBank actor |
| distribution | testis | `ABCB1` inhibitor/substrate | DrugBank actor |
| metabolism | liver | `CYP3A4` inhibitor/substrate, `SLCO1B1` inhibitor, `SLCO2B1` inhibitor | DrugBank actor |
| metabolism | small intestine | `CYP3A4` inhibitor/substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | `ABCB1` inhibitor/substrate | DrugBank actor |
| excretion | liver | `ABCB1` inhibitor/substrate | DrugBank actor |

<sub>Actors without a tissue in the table: Genome polyprotein (modulator).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 01:41 | 0:00 | 1/0/0 | 3/0/0 | 0/0/0 | 2,848/30 | einfracz / qwen3.8-27b | 6 | 1/5 | 6/0 | 0 |

## Coverage

- **PubMed hits:** 25 matched, 14 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 1  ·  extracted 1  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Choi_2016_ACoP_2.pdf` | Yewon Choi et al., A population Pharmacokinetic Analysis o… (2016) | popPK | 10 |  |  | The abstract explicitly lists quantitative population PK parameters (CL/F, Vd/F, Ka, lag time) for telaprevir. |

<sub>queue written 2026-12-08 01:16 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Balaraju_2015 | irrelevant | 0 | 0 | The paper is a medicinal chemistry study on the synthesis and anti-HCV activity of novel compounds, and telaprevir is only mentioned as a current standard of care comparator. |
| PGx | Balaraju_2015 | not_relevant | 0 | 0 | The paper reports the synthesis of new anti-HCV compounds and does not discuss telaprevir pharmacogenomics. |
| popPK | Dufner-Beattie_2014 | irrelevant | 0 | 0 | The paper describes the identification and in-vitro antiviral activity of a novel HCV inhibitor (AP80978), with telaprevir serving only as a comparator for potency, and contains no pharmacokinetic parameter data for telaprevir. |
| PGx | Dufner-Beattie_2014 | not_relevant | 0 | 0 | The paper reports in vitro antiviral activity and target identification for a novel compound (AP80978) and mentions telaprevir only as a comparator for potency, without discussing pharmacogenomics or genetic variants affecting PK/PD. |
| popPK | Gammeltoft_2021 | irrelevant | 0 | 0 | The paper reports in vitro antiviral efficacy (EC50) against SARS-CoV-2, not pharmacokinetic disposition parameters for telaprevir. |
| PGx | Gammeltoft_2021 | not_relevant | 0 | 0 | The paper evaluates the in vitro antiviral efficacy of HCV protease inhibitors against SARS-CoV-2 and does not investigate the impact of any gene variant or genotype on the pharmacokinetic or pharmacodynamic parameters of telaprevir. |
| popPK | Laouénan_2014 | irrelevant | 3 | 4 | This is a PK-viral kinetic modeling study in cirrhotic patients, but telaprevir PK is modeled only as a constant trough concentration (Css = 3.77 µmol/l reported); no disposition parameters (CL, V, Q, ka, half-life with volume) for telaprevir are estimated. |
| popPK | Laouénan_2014_PAGE | irrelevant | 4 | 0 | The study focuses on antiviral effectiveness (EC50) and viral kinetics rather than reporting specific quantitative disposition parameters (CL, V, ka) for telaprevir, and no such numeric values are present in the evidence. |
| popPK | Lee_2011 | irrelevant | 0 | 0 | Telaprevir is only used as a comparator in an in-vitro antiviral synergy assay, with no pharmacokinetic parameters reported. |
| PGx | Lee_2011 | not_relevant | 0 | 0 | The paper investigates the antiviral activity of a plant extract (Acacia confusa) and its synergy with telaprevir, but does not report any pharmacogenomic effects (gene variants) on the PK or PD parameters of telaprevir. |
| popPK | Liu_2022 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of a novel compound (80) with telaprevir used only as a positive control for antiviral activity. |
| PGx | Liu_2022 | not_relevant | 0 | 0 | The paper is a medicinal chemistry study on a new compound, not a pharmacogenomic study on telaprevir. |
| popPK | Loustaud-Ratti_2015 | irrelevant | 0 | 0 | The study analyzes the clinical impact of telaprevir on estimated glomerular filtration rate (eGFR) rather than measuring pharmacokinetic parameters (CL, V, etc.). |
| PGx | Loustaud-Ratti_2015 | not_relevant | 0 | 0 | The paper describes the pharmacodynamic effect of telaprevir on eGFR, but does not report any pharmacogenomic effect (gene variant impact) on PK or PD parameters. |
| popPK | Ma_2020 | irrelevant | 0 | 0 | The study investigates the mechanism of action of an antiviral candidate R523062 against EV-D68, with telaprevir used only as a comparator for antiviral synergy, not for PK characterization. |
| PGx | Ma_2020 | not_relevant | 0 | 0 | The paper focuses on the antiviral mechanism of a new drug candidate for EV-D68; the mention of telaprevir is only to demonstrate additive activity, not to report pharmacogenomic effects on its PK/PD. |
| popPK | Pathak_2017 | irrelevant | 0 | 0 | This is an in-vitro pharmacophore/docking drug-repurposing study; telaprevir is only a screened anti-DENV candidate with EC50 values, no PK disposition parameters. |
| popPK | Peng_2013 | irrelevant | 0 | 0 | The study is in-vitro and mechanistic regarding anilinobenzothiazole derivatives; telaprevir is only mentioned as a co-administered agent for synergy testing, with no PK data provided. |
| PGx | Peng_2013 | not_relevant | 0 | 0 | The paper reports on the antiviral efficacy of a novel compound and its combination with telaprevir, but does not report any pharmacogenomic effects on telaprevir's pharmacokinetics or pharmacodynamics. |
| popPK | Silva_2013 | irrelevant | 0 | 0 | The study reports antiviral potency (Ki, EC50, IC50) and viral load reductions, not pharmacokinetic disposition parameters for telaprevir. |
| PGx | Silva_2013 | not_relevant | 0 | 0 | The paper reports viral genotypes and pharmacodynamic effects (HCV RNA reduction), not human pharmacogenomic effects on PK/PD parameters. |
| popPK | Woot_2021 | irrelevant | 0 | 0 | The study is a viral kinetic model of HCV dynamics in the liver and plasma; it explicitly states that pharmacokinetics of telaprevir were not modeled due to lack of data. |
| PGx | Woot_2021 | not_relevant | 0 | 0 | The paper presents a viral kinetic model of HCV dynamics and does not report any pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of telaprevir. |
| popPK | Wu_2015 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of ribavirin, and telaprevir is only mentioned as a covariate (concomitant use), not as the subject drug for PK parameter reporting. |
| PGx | Wu_2015 | not_relevant | 0 | 0 | The paper reports pharmacokinetic modeling of ribavirin, not telaprevir, although telaprevir is mentioned as a covariate in the ribavirin model. |
| popPK | Wu_2015_ACoP | irrelevant | 0 | 0 | The study models the pharmacokinetics of ribavirin and the effect of telaprevir as a covariate/comparator, not the PK parameters of telaprevir itself. |
| PGx | Wu_2015_ACoP | not_relevant | 2 | 0 | The paper focuses on the pharmacogenetics of Ribavirin (anemia/toxicity), not Telaprevir. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btelaprevir%5D&amp;body=Drug%3A%20telaprevir%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_telaprevir%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-08 01:17 UTC</sub>
