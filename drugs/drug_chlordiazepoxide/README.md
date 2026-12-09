<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N05B&quot;,&quot;href&quot;:&quot;atc/N05B.md&quot;},{&quot;label&quot;:&quot;chlordiazepoxide&quot;}]"></div>

# chlordiazepoxide

- **generic name:** chlordiazepoxide
- **ATC codes:** `N05BA02`
- **DrugBank:** [DB00475](https://go.drugbank.com/drugs/DB00475) · **PubChem:** [CID 2712](https://pubchem.ncbi.nlm.nih.gov/compound/2712)
- **molar mass:** 299.755 g/mol (C16H14ClN3O) — DrugBank
- **groups:** approved, illicit

## About

Chlordiazepoxide is a benzodiazepine medication used to treat anxiety disorders, insomnia, and alcohol withdrawal. It is administered orally in forms such as capsules and tablets. It is an approved medication that is widely used.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q178566](https://www.wikidata.org/wiki/Q178566), [Wikipedia](https://en.wikipedia.org/wiki/Chlordiazepoxide?oldid=1384267917) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (bird), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">bird</span> | [McEachern_1988_GABA_response](drugs/drug_chlordiazepoxide/pd_McEachern_1988_GABA_response.md) | GABA response ← chlordiazepoxide · direct Emax (saturable) effect | — | McEachern AE et al., Benzodiazepine interactions with GABAA…, Molecular pharmacology (1988) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=chlordiazepoxide).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | liver | `CYP3A4` substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` substrate | DrugBank actor |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: GABRA1 (positive allosteric modulator), GABRA1 (target), TSPO (modulator).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-23 17:28 | 0:04 | 0/0/0 | 0/1/0 | 0/0/0 | 4,138/157 | einfracz / qwen3.8-27b | 6 | 1/5 | 6/0 | 0 |

## Coverage

- **PubMed hits:** 55 matched, 20 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Calvi_2022 | irrelevant | 0 | 0 | The paper is a study on Multiple Sclerosis lesion characteristics and does not contain any data for chlordiazepoxide. |
| PGx | Calvi_2022 | not_relevant | 0 | 0 | The paper focuses on MRI lesion characteristics in multiple sclerosis and does not discuss chlordiazepoxide or pharmacogenomics. |
| popPK | Daneshmend_1988 | irrelevant | 0 | 0 | The paper is a review of ketoconazole pharmacokinetics, and chlordiazepoxide is only mentioned as a potential interacting drug without any reported PK parameters for it. |
| PGx | Daneshmend_1988 | not_relevant | 0 | 0 | The paper describes the clinical pharmacokinetics of ketoconazole, not chlordiazepoxide, and does not report pharmacogenomic effects. |
| popPK | Du_2015 | irrelevant | 0 | 0 | The paper studies the developmental toxicity of flame retardants in zebrafish and does not involve chlordiazepoxide or pharmacokinetics. |
| PGx | Du_2015 | not_relevant | 0 | 0 | The paper studies the cardiotoxicity of organophosphate flame retardants in zebrafish, not the pharmacogenomics of chlordiazepoxide. |
| popPK | File_1986 | irrelevant | 0 | 0 | The study is a behavioral pharmacology experiment (place conditioning) in rats and does not report any pharmacokinetic parameters (CL, V, t1/2, etc.) for chlordiazepoxide. |
| PGx | File_1986 | not_relevant | 0 | 0 | The paper studies behavioral effects (place conditioning) of anxiolytic drugs in rats and contains no data on gene variants or pharmacokinetic/pharmacodynamic parameters related to genotype. |
| popPK | Fricks_2008 | irrelevant | 0 | 0 | The paper investigates UDP as an antagonist at P2Y14 receptors and contains no data on chlordiazepoxide pharmacokinetics. |
| PGx | Fricks_2008 | not_relevant | 0 | 0 | The paper discusses the pharmacology of a P2Y14 receptor antagonist (UDP) and does not mention chlordiazepoxide or any pharmacogenomic interactions affecting its PK/PD parameters. |
| popPK | Jost_2026 | irrelevant | 0 | 0 | This is a real-world effectiveness/safety study of foslevodopa/foscarbidopa in Parkinson's disease with no chlordiazepoxide PK parameters; no quantitative disposition values appear. |
| popPK | Kalinowski_2022 | irrelevant | 0 | 0 | This is a clinical outcome study of the timed 25-foot walk in multiple sclerosis patients; no chlordiazepoxide PK parameters are reported anywhere. |
| popPK | Laliberté_2002 | irrelevant | 0 | 0 | The paper describes in vitro enzymology of PDE4A4 and does not report pharmacokinetic parameters for chlordiazepoxide. |
| PGx | Laliberté_2002 | not_relevant | 0 | 0 | The paper describes in vitro phosphorylation of PDE4A4 and its effect on cAMP hydrolysis and rolipram potency, with no mention of chlordiazepoxide, gene variants, or pharmacogenomics. |
| popPK | Mathews_1996 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic electrophysiology study comparing receptor modulation, containing no pharmacokinetic parameters for chlordiazepoxide. |
| PGx | Mathews_1996 | not_relevant | 0 | 0 | The paper describes the pharmacodynamic mechanism of chlordiazepoxide on GABAA receptors in vitro but does not report any pharmacogenomic effects (gene variant/genotype) on PK or PD parameters. |
| popPK | McEachern_1988 | irrelevant | 0 | 0 | The study reports in-vitro pharmacodynamic potency (EC50) and receptor binding parameters (KD, Bmax) for chlordiazepoxide in chick neurons, not pharmacokinetic disposition parameters (CL, V, ka, t1/2). |
| PGx | McEachern_1988 | not_relevant | 0 | 0 | The paper reports standard pharmacodynamics (EC50, binding affinity) in an animal model without any analysis of gene variants or genotypes affecting these parameters. |
| popPK | Merlo_1989 | irrelevant | 0 | 0 | The paper is a behavioral pharmacology study assessing anxiolytic effects in rats, not a pharmacokinetic study, and reports no quantitative disposition parameters (CL, V, t1/2) for chlordiazepoxide. |
| PGx | Merlo_1989 | not_relevant | 0 | 0 | The paper investigates behavioral pharmacology in rats but does not report any genetic variants or pharmacogenomic effects. |
| popPK | Nedelman_2018 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for pasireotide, not chlordiazepoxide. |
| PGx | Nedelman_2018 | not_relevant | 0 | 0 | The paper analyzes population pharmacokinetics of pasireotide, not chlordiazepoxide, and does not report genetic variants or pharmacogenomic effects. |
| popPK | Niespodziany_2020 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiological characterization of a new drug (padsevonil) on GABA receptors, using chlordiazepoxide only as a reference comparator, and does not report any pharmacokinetic parameters. |
| PGx | Niespodziany_2020 | not_relevant | 0 | 0 | The paper characterizes the pharmacodynamics of the novel drug padsevonil on GABA receptors and does not report any genetic variants affecting the PK or PD of chlordiazepoxide. |
| popPK | Nonomura_2026 | irrelevant | 0 | 0 | This is a synthetic biology paper about a caffeine-operated protein dissociation system; chlordiazepoxide is not mentioned and no PK parameters for it appear. |
| popPK | Percival_1997 | irrelevant | 0 | 0 | The paper describes the biochemistry of PDE4A enzyme activation by zinc and does not involve chlordiazepoxide or any pharmacokinetic parameters. |
| PGx | Percival_1997 | not_relevant | 0 | 0 | The paper describes the biochemical mechanism of PDE4A activation by zinc, containing no information on chlordiazepoxide, its pharmacokinetics/pharmacodynamics, or genetic variants. |
| popPK | Sanger_1985 | irrelevant | 0 | 0 | The study is a behavioral pharmacology investigation in mice and does not report any quantitative pharmacokinetic parameters such as clearance, volume, or half-life. |
| PGx | Sanger_1985 | not_relevant | 0 | 0 | The paper studies behavioral effects of benzodiazepines in mice but contains no data on genetic variants or genotypes affecting pharmacokinetics or pharmacodynamics. |
| popPK | Selzer_2015 | irrelevant | 0 | 0 | The paper investigates the in-silico prediction of skin absorption for flufenamic acid, not the pharmacokinetics of chlordiazepoxide. |
| PGx | Selzer_2015 | not_relevant | 0 | 0 | The paper focuses on in-silico modeling of skin absorption for flufenamic acid and contains no mention of chlordiazepoxide, gene variants, or pharmacogenomics. |
| popPK | Simasko_1984 | irrelevant | 0 | 0 | The study reports in vitro receptor binding displacement data (IC50) rather than pharmacokinetic disposition parameters (CL, V, t1/2) for chlordiazepoxide. |
| PGx | Simasko_1984 | not_relevant | 0 | 0 | The study describes the displacement of TRH binding by chlordiazepoxide in tissue assays and contains no information regarding gene variants/genotypes or pharmacokinetic/pharmacodynamic parameters. |
| popPK | Teh_2023 | irrelevant | 0 | 0 | The paper investigates choline kinase inhibitors in Entamoeba histolytica and contains no data related to chlordiazepoxide pharmacokinetics. |
| PGx | Teh_2023 | not_relevant | 0 | 0 | The paper investigates the inhibition of choline kinase in Entamoeba histolytica and does not mention chlordiazepoxide or any human pharmacogenomic effects on its pharmacokinetics or pharmacodynamics. |
| popPK | Tsuboi_2026 | irrelevant | 0 | 0 | The paper focuses on foslevodopa/foscarbidopa for Parkinson's disease and does not report pharmacokinetic parameters for chlordiazepoxide. |
| PGx | Tsuboi_2026 | not_relevant | 0 | 0 | The paper studies foslevodopa/foscarbidopa in Parkinson's disease and does not mention chlordiazepoxide or pharmacogenomics. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bchlordiazepoxide%5D&amp;body=Drug%3A%20chlordiazepoxide%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_chlordiazepoxide%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
