<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Human thrombin&quot;}]"></div>

# Human thrombin

- **generic name:** Human thrombin
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB11571](https://go.drugbank.com/drugs/DB11571) · **PubChem:** none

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
| 2026-12-15 10:02 | 5:48 | 0/0/0 | 0/0/0 | 0/0/0 | 247,617/11,806 | einfracz / qwen3.8-27b | 2 | 2/0 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 82 matched, 73 returned
- **screened:** 2  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_15 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Visich_2006.pdf` | Visich JE et al., Bioavailability and relative tissue dis…, Journal of thrombosis and h… (2006) | popPK | 9 | [10.1111/j.1538-7836.2006.02097.x](https://doi.org/10.1111/j.1538-7836.2006.02097.x) | [16796709](https://pubmed.ncbi.nlm.nih.gov/16796709) | The study reports pharmacokinetic parameters (half-lives) for human thrombin in non-human primates, but specific numeric values for clearance or volume are not explicitly listed in the provided text. |
| `Blackhart_1996.pdf` | Blackhart BD et al., Ligand cross-reactivity within the prot…, The Journal of biological c… (1996) | pd | 5 | [10.1074/jbc.271.28.16466](https://doi.org/10.1074/jbc.271.28.16466) | [8663335](https://www.ncbi.nlm.nih.gov/pubmed/8663335) | metadata signals extractable PD data (EC50) |
| `Leclerc_1995.pdf` | Leclerc NE et al., Inhibitors of phosphodiesterase (pentox…, Journal of cardiovascular p… (1995) | pd | 5 | [10.1097/00005344-199500252-00019](https://doi.org/10.1097/00005344-199500252-00019) | [8699870](https://www.ncbi.nlm.nih.gov/pubmed/8699870) | metadata signals extractable PD data (EC50) |
| `Antonaccio_1993.pdf` | Antonaccio MJ et al., Effects of thrombin and thrombin recept…, The Journal of pharmacology… (1993) | pd | 4 |  | [8331553](https://www.ncbi.nlm.nih.gov/pubmed/8331553) | metadata signals extractable PD data (EC50) |
| `Berry_1994.pdf` | Berry CN et al., Effects of the synthetic thrombin inhib…, Thrombosis and haemostasis (1994) | pd | 4 |  | [7855788](https://www.ncbi.nlm.nih.gov/pubmed/7855788) | metadata signals extractable PD data (IC50) |
| `Chen_2019.pdf` | Chen TR et al., Biflavones from Ginkgo biloba as inhibi…, Bioorganic chemistry (2019) | pd | 4 | [10.1016/j.bioorg.2019.103199](https://doi.org/10.1016/j.bioorg.2019.103199) | [31446241](https://www.ncbi.nlm.nih.gov/pubmed/31446241) | metadata signals extractable PD data (IC50) |
| `Chinni_1998.pdf` | Chinni C et al., Expression and purification of the huma…, Protein expression and puri… (1998) | pd | 4 | [10.1006/prep.1998.0859](https://doi.org/10.1006/prep.1998.0859) | [9631508](https://www.ncbi.nlm.nih.gov/pubmed/9631508) | metadata signals extractable PD data (EC50) |
| `Gandossi_1998.pdf` | Gandossi E et al., Platelet aggregation induced in vitro b…, Thrombosis and haemostasis (1998) | pd | 4 |  | [9843181](https://www.ncbi.nlm.nih.gov/pubmed/9843181) | metadata signals extractable PD data (IC50) |
| `Gast_1994.pdf` | Gast A et al., Inhibition of clot-bound and free (flui…, Blood coagulation & fibrino… (1994) | pd | 4 | [10.1097/00001721-199412000-00003](https://doi.org/10.1097/00001721-199412000-00003) | [7893925](https://www.ncbi.nlm.nih.gov/pubmed/7893925) | metadata signals extractable PD data (IC50) |
| `Hay_1997.pdf` | Hay DW et al., Characterization of endothelin release…, Pulmonary pharmacology & th… (1997) | pd | 4 | [10.1006/pupt.1997.0091](https://doi.org/10.1006/pupt.1997.0091) | [9695142](https://www.ncbi.nlm.nih.gov/pubmed/9695142) | metadata signals extractable PD data (IC50) |
| `Häußler_2015.pdf` | Häußler D et al., A Bisbenzamidine Phosphonate as a Janus…, ChemMedChem (2015) | pd | 4 | [10.1002/cmdc.201500319](https://doi.org/10.1002/cmdc.201500319) | [26306030](https://www.ncbi.nlm.nih.gov/pubmed/26306030) | metadata signals extractable PD data (IC50) |
| `Seibert_1999.pdf` | Seibert C et al., Activation of the rod G-protein Gt by t…, European journal of biochem… (1999) | pd | 4 | [10.1046/j.1432-1327.1999.00927.x](https://doi.org/10.1046/j.1432-1327.1999.00927.x) | [10583385](https://www.ncbi.nlm.nih.gov/pubmed/10583385) | metadata signals extractable PD data (IC50) |
| `Sun_2022.pdf` | Sun Y et al., Molecular dynamic and pharmacological s…, British journal of pharmaco… (2022) | pd | 4 | [10.1111/bph.15816](https://doi.org/10.1111/bph.15816) | [35135035](https://www.ncbi.nlm.nih.gov/pubmed/35135035) | metadata signals extractable PD data (IC50) |
| `Wei_2019.pdf` | Wei LH et al., Natural constituents of St. John's Wort…, International journal of bi… (2019) | pd | 4 | [10.1016/j.ijbiomac.2019.04.181](https://doi.org/10.1016/j.ijbiomac.2019.04.181) | [31047931](https://www.ncbi.nlm.nih.gov/pubmed/31047931) | metadata signals extractable PD data (IC50) |
| `Yu_2019.pdf` | Yu X et al., Anthraquinones from Cassiae semen as th…, Phytochemistry (2019) | pd | 4 | [10.1016/j.phytochem.2019.04.018](https://doi.org/10.1016/j.phytochem.2019.04.018) | [31207449](https://www.ncbi.nlm.nih.gov/pubmed/31207449) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-15 10:01 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Agnelli_1990 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of MF 701 dermatan sulfate, not human thrombin, which is only used as a reagent in the assay. |
| popPK | Al-Horani_2024 | irrelevant | 0 | 0 | The paper is an in-vitro biochemical study investigating the inhibition of human thrombin by cholesteryl sulfate, reporting enzyme kinetics (IC50, Km, Vmax) rather than pharmacokinetic disposition parameters (CL, V, t1/2) for the drug human thrombin. |
| popPK | Antonaccio_1993 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of thrombin's effect on vascular smooth muscle contraction and calcium signaling, not a pharmacokinetic study of drug disposition. |
| popPK | Bernatowicz_1996 | irrelevant | 0 | 0 | The paper describes the development of thrombin receptor antagonist peptides and reports binding affinities (IC50, Kd) and functional assay results, but does not report pharmacokinetic parameters (CL, V, t1/2) for the drug human_thrombin. |
| popPK | Berry_1994 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of thrombin inhibitors (argatroban, hirudin, heparin) and does not report pharmacokinetic parameters for human thrombin. |
| popPK | Berry_2002 | irrelevant | 0 | 0 | The study reports in vitro and ex vivo pharmacodynamic (anticoagulant) effects of a thrombin inhibitor, not the pharmacokinetic disposition parameters of human thrombin itself. |
| popPK | Bichler_1993 | irrelevant | 2 | 0 | The study focuses on the catabolism of hirudin and the thrombin-hirudin complex in rats, using thrombin as a binding partner rather than as the subject drug for PK parameter estimation (no CL, V, or ka for thrombin alone are reported). |
| popPK | Blackhart_1994 | irrelevant | 0 | 0 | The paper describes in vitro receptor binding kinetics (Kd) of thrombin to its receptor, not pharmacokinetic disposition parameters (CL, V, etc.) in a biological system. |
| popPK | Blackhart_1996 | irrelevant | 0 | 0 | The paper describes receptor pharmacology and ligand cross-reactivity (EC50 values for receptor activation) rather than the pharmacokinetic disposition parameters (CL, V, t1/2) of human thrombin. |
| popPK | Chase_2012 | irrelevant | 0 | 0 | no_text gate: only 31 chars of text extracted (&lt; 400) |
| popPK | Chen_2017 | irrelevant | 0 | 0 | The study focuses on the design and synthesis of novel thrombin inhibitors and their antithrombotic effects, not the pharmacokinetic parameters of human thrombin itself. |
| popPK | Chen_2019 | irrelevant | 0 | 0 | The study is an in-vitro biochemical assay investigating the inhibitory effects of Ginkgo biloba constituents on human thrombin, not a pharmacokinetic study of human thrombin as a drug. |
| popPK | Chinni_1998 | irrelevant | 0 | 0 | The paper describes the expression and purification of the thrombin receptor in insect cells and reports functional binding/activation data (EC50), not the pharmacokinetic disposition parameters (CL, V, t1/2) of the drug human thrombin. |
| popPK | Cuesta-González_2019 | irrelevant | 0 | 0 | The study evaluates the functional outcomes of a surgical hemostatic agent (TachoSil) in patients, not the pharmacokinetic parameters of human thrombin. |
| popPK | Côté_1997 | irrelevant | 0 | 0 | The paper describes an immunological mechanism of an antibody against prothrombin and does not report any pharmacokinetic parameters for human thrombin. |
| popPK | DiMaio_1990 | irrelevant | 0 | 0 | The paper reports in-vitro enzymatic inhibition kinetics (Ki, IC50) of thrombin inhibitors, not pharmacokinetic disposition parameters (CL, V, t1/2) for thrombin as a drug. |
| popPK | Dockerill_2025 | irrelevant | 0 | 0 | The paper describes the design and in vivo efficacy of a supramolecular thrombin inhibitor, not the pharmacokinetics of human thrombin itself. |
| popPK | Dougan_2003 | irrelevant | 0 | 0 | The study evaluates DNA aptamers for thrombus imaging and does not report pharmacokinetic parameters (CL, V, etc.) for human thrombin itself. |
| popPK | Eaton_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of dabigatran, not human_thrombin, which is only mentioned as the target of the drug. |
| popPK | Finch_1998 | irrelevant | 0 | 0 | The paper reports in-vitro enzymatic inhibition kinetics (IC50, Kobs) of thrombin, not pharmacokinetic disposition parameters (CL, V, t1/2) for the drug. |
| popPK | Frick_2018 | irrelevant | 0 | 0 | The paper is a mechanistic study on bacterial virulence factors (SIC) interacting with thrombin, not a pharmacokinetic study of human thrombin as a drug. |
| popPK | Gandossi_1998 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of platelet aggregation and thrombin inhibitor potency (IC50), not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Gast_1994 | irrelevant | 0 | 0 | The study reports in vitro inhibition constants (IC50) for thrombin inhibitors, not pharmacokinetic disposition parameters (CL, V, t1/2) for human thrombin. |
| popPK | Gaussem_2002 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the drug S 18326, not the drug human_thrombin itself. |
| popPK | Gibbs_2024 | irrelevant | 0 | 0 | The paper is a systematic review of bleeding prevention interventions (e.g., tranexamic acid) in orthopedic surgery and does not report pharmacokinetic parameters for human thrombin. |
| popPK | Goodnough_1982 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of receptor binding affinity (Kd) on monocytes, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Gygax_1996 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of recombinant hirudin (a thrombin inhibitor), not human thrombin itself, and human thrombin is only mentioned as the target of the drug. |
| popPK | Harrison_2019 | irrelevant | 0 | 0 | The paper is a clinical audit of a surgical procedure using a tissue sealant and does not report any pharmacokinetic parameters for human thrombin. |
| popPK | Hay_1997 | irrelevant | 0 | 0 | The study investigates endothelin release in guinea-pig tracheal epithelium where human thrombin is used as a proinflammatory stimulus, not as the subject of pharmacokinetic analysis. |
| popPK | Huang_2019 | irrelevant | 0 | 0 | The study characterizes the pharmacological and pharmacodynamic properties of a thrombin inhibitor (JNJ-64179375), not the pharmacokinetic disposition parameters (CL, V, etc.) of human thrombin itself. |
| popPK | Häußler_2015 | irrelevant | 0 | 0 | The paper reports in vitro enzymatic inhibition kinetics (kinac/Ki, IC50) for a compound against human thrombin, not pharmacokinetic disposition parameters (CL, V, t1/2) for the drug human thrombin. |
| popPK | Kaya_2026 | irrelevant | 0 | 0 | The paper is a QSAR study predicting inhibitory activity (Ki/IC50) of compounds against thrombin, not a pharmacokinetic study of thrombin itself. |
| popPK | Krissanaprasit_2019 | irrelevant | 0 | 0 | The paper describes the design and in vitro characterization of RNA origami anticoagulants that bind thrombin, but does not report pharmacokinetic parameters (CL, V, etc.) for thrombin itself. |
| popPK | Ku_1993 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic vascular effects of a thrombin receptor agonist peptide (TRAP) in dogs, not the pharmacokinetic disposition parameters of human thrombin. |
| popPK | Leclerc_1995 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of tissue factor expression in cultured cells using thrombin as a stimulus, not a pharmacokinetic study of thrombin. |
| popPK | Long_2003 | irrelevant | 0 | 0 | The paper describes the characterization of a monoclonal antibody and its effect on thrombin-antithrombin complex binding/inhibition, but does not report quantitative pharmacokinetic parameters (CL, V, etc.) for human thrombin. |
| popPK | Molino_1997 | irrelevant | 0 | 0 | The paper is a mechanistic study of receptor signaling and clearance on endothelial cells, not a pharmacokinetic study of the drug human thrombin. |
| popPK | Okayama_1996 | irrelevant | 0 | 0 | The study focuses on the synthesis and in-vitro antithrombin activity (IC50) of peptide analogs, not the pharmacokinetic disposition parameters of human thrombin. |
| popPK | Parkinson_1993 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of thrombin's effect on endothelial cell activation and permeability, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Pozzi_2013 | irrelevant | 0 | 0 | The study characterizes the binding interaction and functional inhibition of thrombin by β2-glycoprotein I, not the pharmacokinetic disposition (clearance, volume, half-life) of thrombin as a drug. |
| popPK | Rupin_2011 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and efficacy of the drug S35972 (a thrombin inhibitor), not the pharmacokinetics of human thrombin itself. |
| popPK | Seibert_1999 | irrelevant | 0 | 0 | The paper describes in vitro mechanistic studies of G-protein coupling and receptor activation kinetics, not the pharmacokinetic disposition of thrombin. |
| popPK | Shah_2006 | irrelevant | 0 | 0 | The study evaluates the clinical efficacy of a fibrin sealant (Tisseel) in a surgical procedure and does not report pharmacokinetic parameters for human thrombin. |
| popPK | Shi_2020 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study of thrombin inhibition by licorice constituents, reporting IC50 and Ki values, but contains no pharmacokinetic parameters (CL, V, ka, etc.) for human thrombin. |
| popPK | Shimohigashi_1995 | irrelevant | 0 | 0 | The study is a mechanistic investigation of receptor activation by snake venom enzymes, not a pharmacokinetic study of human thrombin. |
| popPK | Sohn_2014 | irrelevant | 0 | 0 | The study is a mechanistic animal model of Peyronie's disease where thrombin is used as a reagent to induce plaques, not as the subject drug for pharmacokinetic analysis. |
| popPK | Suidan_1992 | irrelevant | 0 | 0 | The study is a mechanistic investigation of thrombin's biological effect on neuronal cells (neurite retraction) and does not report pharmacokinetic parameters such as clearance or volume of distribution. |
| popPK | Sun_2022 | irrelevant | 0 | 0 | The study investigates the pharmacological effects of hirudin variants (thrombin inhibitors) on human thrombin, rather than the pharmacokinetic disposition parameters of human thrombin itself. |
| popPK | Taka_2000 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of thrombin inhibitors on platelet function and coagulation, not a pharmacokinetic study reporting disposition parameters for human thrombin. |
| popPK | Tang_2002 | irrelevant | 0 | 0 | The study investigates the antimicrobial activity of peptides released from platelets stimulated by thrombin, not the pharmacokinetics of thrombin itself. |
| popPK | Tarantino_1997 | irrelevant | 0 | 0 | The paper is a case report on the immunological treatment of a Factor V inhibitor, not a pharmacokinetic study of human thrombin. |
| popPK | Timmons_1984 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on platelet binding of von Willebrand factor and fibrinogen, not a pharmacokinetic study of human thrombin. |
| PGx | Valnickova_2006 | not_relevant | 0 | 0 | The paper describes post-translational modifications and structural properties of TAFI, not the pharmacokinetics or pharmacodynamics of human thrombin, nor does it involve genetic variants. |
| popPK | Visich_2006 | relevant | 9 | 4 | The study reports pharmacokinetic parameters (half-lives) for human thrombin in non-human primates, but specific numeric values for clearance or volume are not explicitly listed in the provided text. |
| popPK | Wei_2019 | irrelevant | 0 | 0 | The study is an in-vitro biochemical assay investigating the inhibition of thrombin activity by St. John's Wort constituents, not a pharmacokinetic study of thrombin disposition. |
| popPK | Wienen_2007 | irrelevant | 0 | 0 | The study characterizes dabigatran as an inhibitor of human thrombin, not the pharmacokinetics of human thrombin itself. |
| popPK | Winger_1996 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro bioactivity of a lipopeptide conjugate mimicking the thrombin receptor, not the pharmacokinetics of the drug human thrombin. |
| popPK | Yang_2017 | irrelevant | 0 | 0 | The study focuses on the synthesis and in vitro/in vivo anticoagulant activity of dabigatran derivatives, not the pharmacokinetic parameters of human thrombin itself. |
| popPK | Yeleswarapu_2025 | irrelevant | 0 | 0 | The study focuses on the physicochemical properties and cellular responses of hydrogel formulations using recombinant thrombin as a reagent, not on the pharmacokinetic disposition of thrombin itself. |
| PGx | Yeleswarapu_2025 | not_relevant | 0 | 0 | The paper evaluates the physicochemical properties and cellular responses of hydrogel formulations for extracellular vesicle delivery, containing no data on human gene variants or pharmacogenomic effects on thrombin PK/PD. |
| popPK | Yu_2019 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of thrombin inhibitors (anthraquinones) and does not report pharmacokinetic parameters for human thrombin. |
| popPK | Zavyalova_2012 | irrelevant | 0 | 0 | The study focuses on the in vitro binding kinetics and species specificity of DNA aptamers targeting thrombin, not the pharmacokinetic disposition parameters of thrombin itself. |
| PGx | Zhou_2021 | not_relevant | 0 | 0 | The paper describes a biomaterial for corneal wound healing and does not involve human thrombin or pharmacogenomics. |
| popPK | van_2018 | irrelevant | 0 | 0 | The paper is a clinical trial protocol for mastectomy wound closure and contains no pharmacokinetic data for human_thrombin. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bhuman_thrombin%5D&amp;body=Drug%3A%20human_thrombin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_human_thrombin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
