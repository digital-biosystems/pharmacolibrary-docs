<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Fenitrothion&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Fenitrothion_Inoue2008_reference&quot;,&quot;label&quot;:&quot;Inoue_2008_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_fenitrothion/Fenitrothion_Inoue2008_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false}]"></div>

# Fenitrothion

- **generic name:** Fenitrothion
- **T3DB:** [T3D3839](http://www.t3db.ca/toxins/T3D3839) · **PubChem:** [CID 31200](https://pubchem.ncbi.nlm.nih.gov/compound/31200)

## About

Fenitrothion is an organophospahate insecticide that has been used since 1959 to control insects on rice, cereals, fruits, vegetables, stored grains, cotton, to control insects in forests and for fly, mosquito, and cockroach control in public health programs. Between 15 000 and 20 000 tons of fenitrothion are produced per year. The health effects of finitrothion are consistent with those of other organophosphates and are the result of cholinesterase inhibition.

- **Category:** Pesticide, Synthetic Toxin
- **Sources and uses:** This is a man-made compound that is used as a pesticide.
- **Mechanism of toxicity:** Fenitrothion is a cholinesterase or acetylcholinesterase (AChE) inhibitor. A cholinesterase inhibitor (or 'anticholinesterase') suppresses the action of acetylcholinesterase. …
- **Health effects:** Acute exposure to cholinesterase inhibitors can cause a cholinergic crisis characterized by severe nausea/vomiting, salivation, sweating, bradycardia, hypotension, collapse, and convulsions. Increasing muscle weakness is a possibility and may result in death if respiratory muscles are involved. …
- **Treatment:** If the compound has been ingested, rapid gastric lavage should be performed using 5% sodium bicarbonate. …

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D3839">T3DB T3D3839</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 122-14-5 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:34757">ChEBI 34757</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| fenitrothion | parent | 277.231 | C9H12NO5PS | PubChem | [31200](https://pubchem.ncbi.nlm.nih.gov/compound/31200) | Inoue_2008, Meaklim_2003, Sancho_1998 |
| 3-methyl-4-nitrophenol | metabolite | — (mass units only) | — | — | — | — |
| Fenitro-oxon | metabolite | — (mass units only) | — | — | — | — |
| Fenitrothion oxon (FNO) | metabolite | — (mass units only) | — | — | — | — |
| Mononitro-p-cresol (MNP) | metabolite | — (mass units only) | — | — | — | — |

## Start here

> **Inoue_2008_reference** — <span class="pk-badge pk-badge--neutral">Not simulated</span> acute fenitrothion self-poisoning patients admitted to the intensive care unit, n = 12. [Run it in the simulator](drugs/toxin_fenitrothion/Fenitrothion_Inoue2008_reference.md?tab=Simulation) · [record](drugs/toxin_fenitrothion/Fenitrothion_Inoue2008_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Not simulated" data-sim="yes"></span><span class="pk-badge pk-badge--neutral">Not simulated</span> | [Inoue_2008_reference](drugs/toxin_fenitrothion/Fenitrothion_Inoue2008_reference.md) | ▶ model + simulator | retention, 1 pool | 1 | Inoue S et al., Prognostic factors and toxicokinetics i…, Clinical toxicology (Philad… (2008) | [10.1080/15563650701666280](https://doi.org/10.1080/15563650701666280) |
| <span class="pk-rf" hidden data-species="fish" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (fish), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">fish</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Sancho_1998_reference](drugs/toxin_fenitrothion/Fenitrothion_Sancho1998_reference.md) | held back | 1-compartment, IV | 1 | Sancho E et al., Pesticide toxicokinetics in fish: accum…, Ecotoxicology and environme… (1998) | [10.1006/eesa.1998.1704](https://doi.org/10.1006/eesa.1998.1704) |
| <span class="pk-rf" hidden data-species="human + animal" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Chen_2023_reference](drugs/toxin_fenitrothion/Fenitrothion_Chen2023_reference.md) | — | 1-compartment (no model) | 0 | Chen J et al., Acetylcholinesterase Inhibition in Rats…, Environmental science & tec… (2023) | [10.1021/acs.est.3c07077](https://doi.org/10.1021/acs.est.3c07077) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [Meaklim_2003_day_1](drugs/toxin_fenitrothion/Fenitrothion_Meaklim2003_day_1.md) | — | retention function (no model) | 4 | Meaklim J et al., Fenitrothion: toxicokinetics and toxico…, Environmental health perspe… (2003) | [10.1289/ehp.5726](https://doi.org/10.1289/ehp.5726) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [↳ day_4](drugs/toxin_fenitrothion/Fenitrothion_Meaklim2003_day_4.md) | — | retention function (no model) | 4 |  |  |
| <span class="pk-rf" hidden data-species="human + animal" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Moerenhout_2024_reference](drugs/toxin_fenitrothion/Fenitrothion_Moerenhout2024_reference.md) | — | 1-compartment (no model) | 0 | Moerenhout TMJA et al., Development of a Generic Physiologicall…, Environmental science & tec… (2024) | [10.1021/acs.est.4c06534](https://doi.org/10.1021/acs.est.4c06534) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-06 10:16 | 24:20 | 2/4/0 | 0/0/0 | 0/0/0 | 430,917/39,434 | einfracz / qwen3.8-27b | 19 | 0/13 | 19/0 | 0 |

## Coverage

- **PubMed hits:** 151 matched, 82 returned
- **screened:** 5  ·  **relevant:** 5
- **records:** 6  ·  extracted 1  ·  needs review 1  ·  rejected 4  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_5 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Inoue_2008.pdf` | Inoue S et al., Prognostic factors and toxicokinetics i…, Clinical toxicology (Philad… (2008) | popPK | 10 | [10.1080/15563650701666280](https://doi.org/10.1080/15563650701666280) | [18584365](https://pubmed.ncbi.nlm.nih.gov/18584365) | The abstract explicitly reports quantitative toxicokinetic parameters (distribution half-life 2.5 h, elimination half-life 49.8 h) for fenitrothion in humans. |
| `Sancho_1998.pdf` | Sancho E et al., Pesticide toxicokinetics in fish: accum…, Ecotoxicology and environme… (1998) | popPK | 10 | [10.1006/eesa.1998.1704](https://doi.org/10.1006/eesa.1998.1704) | [9799575](https://pubmed.ncbi.nlm.nih.gov/9799575) | The paper explicitly reports quantitative toxicokinetic parameters for fenitrothion in eels, including excretion rate constants (K2) of 0.06 and 0.04 h-1 and half-lives less than 24 h. |
| `Sartorelli_1998.pdf` | Sartorelli P et al., Prediction of percutaneous absorption f…, The Annals of occupational… (1998) | popPK | 9 | [10.1016/s0003-4878(98)00021-0](https://doi.org/10.1016/s0003-4878(98)00021-0) | [9713250](https://pubmed.ncbi.nlm.nih.gov/9713250) | The paper reports in vitro dermal permeability coefficients (Kp) for fenitrothion, but the specific numeric values are not present in the provided text. |
| `Matsumura_1997.pdf` | Matsumura H et al., Cooperative inhibition of acetylcholine…, Archives of toxicology (1997) | pd | 4 | [10.1007/s002040050369](https://doi.org/10.1007/s002040050369) | [9049051](https://www.ncbi.nlm.nih.gov/pubmed/9049051) | metadata signals extractable PD data (sigmoid) |
| `Abass_2009.pdf` | Abass K et al., An evaluation of the cytochrome P450 in…, Journal of environmental sc… (2009) | pgx | 7 | [10.1080/03601230902997766](https://doi.org/10.1080/03601230902997766) | [20183062](https://www.ncbi.nlm.nih.gov/pubmed/20183062) | metadata signals extractable PGX data (CYP1A1, PK/PD-context) |

<sub>queue written 2026-12-06 10:06 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Abass_2009 | not_relevant | 0 | 0 | The paper studies CYP inhibition by pesticides in vitro and does not report pharmacogenomic effects on a PK/PD parameter for fenitrothion. |
| PGx | Abass_2013 | not_relevant | 0 | 0 | The paper investigates the inhibitory effects of pesticides on human hepatic cytochrome P450 enzymes, not the effect of gene variants on fenitrothion pharmacokinetics or pharmacodynamics. |
| PGx | Abd-Elhakim_2021 | not_relevant | 0 | 0 | The paper investigates the protective effect of curcumin on fenitrothion-induced toxicity in rats and does not report any pharmacogenomic analysis or how genetic variants affect fenitrothion's PK/PD. |
| popPK | Alsheikh_2016 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Assogba_2014 | not_relevant | 0 | 0 | The paper investigates insecticide resistance in Anopheles mosquitoes (target gene ace-1), not human pharmacogenomics or human PK/PD parameters for fenitrothion. |
| PGx | Aïkpon_2014 | not_relevant | 0 | 0 | The paper reports insecticide resistance in mosquitoes, not human pharmacogenomic effects on PK/PD parameters. |
| popPK | Bansal_2004 | irrelevant | 0 | 0 | The paper reports acute toxicity (LC50) for mosquito larvae, not toxicokinetic parameters (half-life, clearance, partition coefficients) for fenitrothion. |
| popPK | Bansal_2007 | irrelevant | 0 | 0 | The paper reports LC50 values (toxicity) for mosquito larvae, which are not toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Chiba_2011 | irrelevant | 2 | 10 | The paper reports IC50/Ki values for hOAT1 inhibition in vitro, which are transport binding affinities rather than toxicokinetic disposition parameters (e.g., clearance, half-life) of fenitrothion itself. |
| popPK | Chiba_2013 | irrelevant | 0 | 0 | The study reports in vitro transporter inhibition constants (IC50/Ki) for fenitrothion, which are not among the quantitative toxicokinetic parameters (half-life, clearance, partition coefficients, PBPK parameters) listed as relevant. |
| PGx | Djègbè_2011 | not_relevant | 1 | 0 | The paper reports insecticide resistance in malaria vectors (mosquitoes) and does not involve human pharmacokinetics or pharmacodynamics for fenitrothion. |
| popPK | Ganguly_1994 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | He_2025 | not_relevant | 5 | 2 | The paper reports a pharmacodynamic effect (mortality resistance) linked to genotypes, but for fenitrothion, it only provides a pooled mortality rate without a specific genotype-to-response association or fitted effect size. |
| PGx | Jin_2026 | not_relevant | 0 | 0 | The paper reports no resistance to fenitrothion and focuses on pyrethroid resistance via kdr mutations; no pharmacogenomic effect on fenitrothion PK/PD is reported. |
| popPK | Julvez_1987 | irrelevant | 0 | 0 | The paper describes the use of fenitrothion as an insecticide for malaria control in an epidemiological study and reports no toxicokinetic parameters. |
| popPK | Khaksar_2021 | irrelevant | 0 | 0 | The paper reports lethal concentrations (LC50/LC90) for insecticide efficacy in cockroaches, not toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| PGx | Korany_2011 | not_relevant | 0 | 0 | The study investigates the protective effects of antioxidant extracts against fenitrothion toxicity in rats and does not assess the impact of gene variants or genotypes on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Lee_2006 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Lee_2007 | not_relevant | 4 | 5 | The paper reports a significant association between PON1 genotypes and urinary organophosphate metabolite concentrations (a PK parameter), but the conclusion explicitly states that the contribution of the polymorphism to OP metabolism is unclear, and no fitted effect size or quantitative pharmacogenomic parameter change is provided. |
| popPK | Nigg_2000 | irrelevant | 0 | 0 | The paper is a review discussing the mechanism of organophosphorus toxicity and biomarkers generally, with no specific quantitative kinetic parameters for fenitrothion provided in the text. |
| popPK | Olisah_2023 | irrelevant | 0 | 0 | The paper reports static tissue concentrations and health risk assessments in fish, lacking any quantitative toxicokinetic parameters (half-lives, rate constants, etc.) for fenitrothion. |
| popPK | Peña-Llopis_2002 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Peña-Llopis_2014 | irrelevant | 0 | 0 | The paper focuses on N-acetylcysteine treatment for depuration in shellfish and lacks specific quantitative toxicokinetic parameters (e.g., rate constants, half-lives) for fenitrothion itself. |
| popPK | Raveloson_2025 | irrelevant | 0 | 0 | The study focuses on insecticide resistance bioassays in fleas and reports diagnostic doses and enzyme activities, but provides no toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for fenitrothion. |
| popPK | Saipollizan_2021 | irrelevant | 0 | 0 | The paper reports insecticidal efficacy and toxicity (LD50, mortality) in cockroaches, not toxicokinetic parameters (half-life, clearance, etc.) for fenitrothion. |
| popPK | Sarikaya_2004 | irrelevant | 0 | 0 | The paper reports an acute toxicity LC50 value (mortality endpoint) for a fish species, not quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Sarikaya_2007 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Sarikaya_2011 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Sartorelli_1998 | relevant | 9 | 0 | The paper reports in vitro dermal permeability coefficients (Kp) for fenitrothion, but the specific numeric values are not present in the provided text. |
| PGx | Sato_2016 | not_relevant | 6 | 9 | The study reports genetic influences on PON1 activity (an enzyme activity/PD parameter, not a PK parameter) and urinary metabolite concentrations (a PD/Toxicokinetic parameter, but reported as associations, not fitted effect sizes); fenitrothion oxon is used as a substrate to assay enzyme activity, not as a pharmacokinetic parameter. |
| popPK | Shirani-Bidabadi_2020 | irrelevant | 0 | 0 | The paper reports insecticide susceptibility (LT50) in sandflies for DDT and pyrethroids; fenitrothion is only mentioned in the background as a commonly used insecticide and no kinetic parameters or susceptibility data for it are presented. |
| popPK | Simonet_1978 | irrelevant | 0 | 0 | The paper reports an EC50 value (toxicity endpoint) from a bioassay using mosquito larvae, not a kinetic parameter (half-life, clearance, partition coefficient) for fenitrothion. |
| popPK | Singh_1996 | irrelevant | 0 | 0 | The paper reports insecticide susceptibility (LC50) in mosquitoes, which is a toxicological potency metric, not a toxicokinetic parameter (e.g., half-life, clearance, partition coefficient). |
| popPK | Southam_2011 | irrelevant | 1 | 0 | The paper focuses on metabolomics and molecular toxicity (ACh, steroid levels) in fish, reporting only fold-changes in metabolite concentrations and gene expression without any quantitative toxicokinetic parameters (e.g., half-life, clearance, rate constants) for fenitrothion. |
| popPK | Srivastava_2001 | irrelevant | 0 | 0 | The paper reports kinetic parameters for the antidote 2-pyridine aldoxime (2-PAM), not for the subject substance fenitrothion. |
| popPK | Takegami_2015 | irrelevant | 2 | 0 | The paper reports in vitro partition coefficients (liposome-water) for fenitrothion, which is not a standard toxicokinetic parameter (like clearance, half-life, or bio-partitioning) in the context of animal/human disposition, and no numeric values are provided in the evidence. |
| popPK | Takeuchi_2012 | irrelevant | 0 | 0 | The paper reports acute toxicity (LD50) data for stink bugs, which is a dose-response/outcome study lacking specific toxicokinetic parameters (e.g., half-life, clearance, partition coefficients). |
| popPK | Vahedi_2024 | irrelevant | 0 | 0 | The paper reports LD50 (toxicity) values for fenitrothion in German cockroaches, which are dose-response endpoints and not toxicokinetic parameters (half-life, clearance, partition coefficients, etc.). |
| popPK | Wang_2020 | irrelevant | 0 | 0 | The paper describes an analytical method for detecting the metabolite of fenitrothion but does not report any toxicokinetic parameters (half-life, clearance, partition coefficients, etc.). |
| popPK | Yarita_2021 | irrelevant | 0 | 0 | The paper describes an analytical extraction method for pesticide residues in vegetables and does not report any toxicokinetic parameters for fenitrothion. |
| popPK | Zhang_1992 | irrelevant | 0 | 0 | The paper characterizes the deacetylation of cinobufagin in rats, using fenitrothion only as an inhibitor, and reports no kinetic parameters for fenitrothion itself. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bfenitrothion%5D&amp;body=Drug%3A%20fenitrothion%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_fenitrothion%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-06 10:06 UTC</sub>
