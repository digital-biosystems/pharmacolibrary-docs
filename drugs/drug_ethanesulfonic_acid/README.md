<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Ethanesulfonic acid&quot;}]"></div>

# Ethanesulfonic acid

- **generic name:** Ethanesulfonic acid
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB03635](https://go.drugbank.com/drugs/DB03635) · **PubChem:** [CID 11668](https://pubchem.ncbi.nlm.nih.gov/compound/11668)
- **molar mass:** 110.132 g/mol (C2H6O3S) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Ethanesulfonic_acid">Wikipedia</a></small></p>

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
| 2026-12-15 16:36 | 6:26 | 0/0/0 | 0/0/0 | 0/0/0 | 391,659/12,936 | einfracz / qwen3.8-27b | 6 | 5/1 | 6/0 | 0 |

## Coverage

- **PubMed hits:** 82 matched, 79 returned
- **screened:** 6  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_5 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Hayashi_1987.pdf` | Hayashi S et al., Endothelium-dependent relaxations in ra…, The Journal of pharmacology… (1987) | pd | 4 |  | [3612549](https://www.ncbi.nlm.nih.gov/pubmed/3612549) | metadata signals extractable PD data (EC50) |
| `Meldrum_1992.pdf` | Meldrum BS et al., Reduction of glutamate release and prot…, Brain research (1992) | pd | 4 | [10.1016/0006-8993(92)91254-c](https://doi.org/10.1016/0006-8993(92)91254-c) | [1458310](https://www.ncbi.nlm.nih.gov/pubmed/1458310) | metadata signals extractable PD data (IC50) |
| `Schorr_2005.pdf` | Schorr K et al., Optimisation of a human neutrophil elas…, Biologicals : journal of th… (2005) | pd | 4 | [10.1016/j.biologicals.2005.06.001](https://doi.org/10.1016/j.biologicals.2005.06.001) | [16098762](https://www.ncbi.nlm.nih.gov/pubmed/16098762) | metadata signals extractable PD data (IC50) |
| `Tu_2013.pdf` | Tu M et al., Organic cation transporter 1 mediates t…, Toxicology (2013) | pd | 4 | [10.1016/j.tox.2013.06.009](https://doi.org/10.1016/j.tox.2013.06.009) | [23831208](https://www.ncbi.nlm.nih.gov/pubmed/23831208) | metadata signals extractable PD data (IC50) |
| `Visconti_1999.pdf` | Visconti PE et al., Roles of bicarbonate, cAMP, and protein…, Biology of reproduction (1999) | pd | 4 | [10.1095/biolreprod61.1.76](https://doi.org/10.1095/biolreprod61.1.76) | [10377034](https://www.ncbi.nlm.nih.gov/pubmed/10377034) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-12-15 16:35 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Asnagli_2023 | irrelevant | 0 | 0 | The paper describes a CTPS1 inhibitor for lymphoma and does not report pharmacokinetic parameters for ethanesulfonic acid. |
| popPK | Bailus_2021 | irrelevant | 0 | 0 | The paper investigates the mechanism of action of FKBP5 inhibitors in Huntington's disease models and does not report pharmacokinetic parameters for ethanesulfonic acid (MES), which is only listed as a buffer component in the abbreviations. |
| popPK | Boshuizen_2014 | irrelevant | 0 | 0 | The paper describes the development of monoclonal antibodies against CXCR2 and contains no pharmacokinetic data for ethanesulfonic acid. |
| popPK | Bouleau_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of radiolabeled anti-PD-L1 antibodies in mice, not ethanesulfonic acid. |
| popPK | Boutzoukas_2025 | irrelevant | 0 | 0 | The study reports population pharmacokinetics for meropenem, not ethanesulfonic acid. |
| popPK | Burke_1980 | irrelevant | 0 | 0 | The paper describes a virology assay for infectious hematopoietic necrosis virus and does not report pharmacokinetic parameters for ethanesulfonic acid. |
| popPK | Cao_2013 | irrelevant | 0 | 0 | The study focuses on prodrugs of oleanolic acid, and ethanesulfonic acid is only mentioned as a buffer component (MES/HEPES), not as the subject drug. |
| popPK | Chu_1983 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on sarcoplasmic reticulum function and does not report pharmacokinetic parameters for ethanesulfonic acid. |
| popPK | Dai_2022 | irrelevant | 0 | 0 | The paper is a materials science study on chromium removal using zero-valent iron, where ethanesulfonic acid is used only as a buffer component, not as a subject drug for pharmacokinetic analysis. |
| popPK | Fangueiro_2014 | irrelevant | 0 | 0 | The paper focuses on the stability of epigallocatechin gallate (EGCG) in HEPES buffer, not the pharmacokinetics of ethanesulfonic acid. |
| popPK | Fatima_2021 | irrelevant | 0 | 0 | The paper investigates the anticancer potential of neomenthol, not the pharmacokinetics of ethanesulfonic acid. |
| popPK | Frosini_2003 | irrelevant | 0 | 0 | The paper is an in-vitro binding study of taurine analogues and does not report pharmacokinetic parameters for ethanesulfonic acid. |
| popPK | Frączyk_2016 | irrelevant | 0 | 0 | The paper studies the coordination chemistry of copper, amyloid beta, and glutamate, and mentions HEPES (which contains an ethanesulfonic acid moiety) only as a buffer, not as a pharmacokinetic subject. |
| popPK | Furukawa_2014 | irrelevant | 0 | 0 | The paper is a developmental neuroscience study on GABA and taurine in mouse/rat brains, and ethanesulfonic acid (GES) is used only as a taurine transporter inhibitor, not as the subject drug for PK analysis. |
| popPK | Guo_1994 | irrelevant | 0 | 0 | The study investigates the electrophysiological effects of lactate on sodium channels in guinea pig myocytes and does not report pharmacokinetic parameters for ethanesulfonic acid. |
| popPK | Gómez-Perales_2021 | irrelevant | 0 | 0 | no_text gate: only 59 chars of text extracted (&lt; 400) |
| popPK | Hardikar_2001 | irrelevant | 0 | 0 | The study investigates the cryopreservation of islets using taurine (2-aminoethanesulfonic acid) as a stabilizer, not the pharmacokinetics of ethanesulfonic acid. |
| popPK | Hayashi_1987 | irrelevant | 0 | 0 | The paper is a pharmacodynamic study on rabbit aorta using N-2-hydroxyethylpiperazine-N'-2-ethanesulfonic acid (Hepes) as a buffer, not a pharmacokinetic study of ethanesulfonic acid. |
| popPK | Horemans_2016 | irrelevant | 0 | 0 | The paper studies uranium toxicity in the plant Lemna minor and uses MES (2-(N-morpholino)ethanesulfonic acid) as a buffer, not ethanesulfonic acid as a drug subject for PK analysis. |
| popPK | Hu_2010 | irrelevant | 0 | 0 | The paper describes an in-vitro capillary electrophoresis method for screening MAO-B inhibitors and does not report pharmacokinetic parameters for ethanesulfonic acid. |
| PGx | Hu_2016 | not_relevant | 0 | 0 | The paper studies cisplatin resistance and uses MES (2-(N-morpholino)-ethanesulfonic acid) as a buffer to mimic acidic conditions, not as the drug of interest, and does not report pharmacogenomic effects on PK/PD parameters. |
| popPK | Hugel_2012 | irrelevant | 0 | 0 | The paper investigates the effect of HEPES (a buffer) on GABAA receptors in rat neurons and does not report pharmacokinetic parameters for ethanesulfonic acid. |
| popPK | Huttunen_2023 | irrelevant | 0 | 0 | The paper focuses on in-vitro transporter interactions (SNAT2/LAT1) in MCF-7 cells and does not report pharmacokinetic parameters for ethanesulfonic acid. |
| popPK | Iikuni_2022 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of 111In-labeled exendin-4 derivatives, not ethanesulfonic acid (which is only mentioned as a buffer component). |
| popPK | Ilyaskin_2026 | irrelevant | 0 | 0 | The paper investigates the structural and functional roles of GRIP domains in ENaC subunits using molecular dynamics and electrophysiology, and does not report pharmacokinetic parameters for ethanesulfonic acid. |
| popPK | Jin_2026 | irrelevant | 0 | 0 | The paper describes a chemical method for peptide bicyclization and phage display screening, containing no pharmacokinetic data for ethanesulfonic acid. |
| popPK | Kapelski_2019 | irrelevant | 0 | 0 | The paper describes the structural and functional characterization of bispecific antibodies (CD19xCD3) and does not involve the drug ethanesulfonic acid. |
| popPK | Karaki_1981 | irrelevant | 0 | 0 | The study investigates the effect of HEPES (a buffer) on smooth muscle contractility, not the pharmacokinetics of ethanesulfonic acid. |
| popPK | Kuchař_2024 | irrelevant | 0 | 0 | The paper describes a protein antagonist for IL-22R1 and its effect on colitis in mice, with no mention of ethanesulfonic acid or its pharmacokinetics. |
| popPK | Li_2021 | irrelevant | 0 | 0 | The paper studies Salmonella persistence in mice and does not report pharmacokinetic parameters for ethanesulfonic acid. |
| popPK | Ma_2021 | irrelevant | 0 | 0 | The paper investigates the mechanism of TMEM16A channel inhibition by cholesterol in endothelial cells and does not report pharmacokinetic parameters for ethanesulfonic acid. |
| popPK | Madders_2025 | irrelevant | 0 | 0 | The paper studies cardiac beta-adrenergic receptors in rat myocytes using isoprenaline and is unrelated to the pharmacokinetics of ethanesulfonic acid. |
| popPK | Matsuzaki_1989 | irrelevant | 0 | 0 | The study is an in vitro electrophysiology paper on chloride channel blockers in rabbit renal tissue, not a pharmacokinetic study of ethanesulfonic acid. |
| popPK | McKeown_2024 | irrelevant | 0 | 0 | The paper describes the synthesis and antiproliferative effects of ethanoanthracene compounds in cancer cell lines and does not report pharmacokinetic parameters for ethanesulfonic acid. |
| popPK | Meldrum_1992 | irrelevant | 0 | 0 | The study focuses on the neuroprotective and glutamate-release inhibitory effects of BW 1003C87, not on the pharmacokinetic disposition parameters (CL, V, etc.) of ethanesulfonic acid. |
| popPK | Middleton_2001 | irrelevant | 0 | 0 | The study investigates ion transport in human airway epithelium using HEPES (which contains an ethanesulfonic acid moiety) as a buffer, not the pharmacokinetics of ethanesulfonic acid as a drug. |
| popPK | Mogi_2023 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of SAF312 (Libvatrep), and ethanesulfonic acid is only mentioned as a chemical reagent (MES buffer) used in the assay, not as the subject drug. |
| popPK | Muratspahić_2023 | irrelevant | 0 | 0 | The paper focuses on the design of peptide-drug conjugates for the kappa-opioid receptor and does not involve ethanesulfonic acid or its pharmacokinetics. |
| popPK | Natsch_2021 | irrelevant | 0 | 0 | The paper investigates the estrogenic activity of benzyl salicylate in vitro, not the pharmacokinetics of ethanesulfonic acid. |
| popPK | Rahmi_2017 | irrelevant | 0 | 0 | The paper is an in-vitro study on the anti-inflammatory effects of plant extracts and does not report pharmacokinetic parameters for ethanesulfonic acid. |
| PGx | Raj_2014 | not_relevant | 0 | 0 | The paper focuses on gene expression in Giardia lamblia under oxidative stress and does not mention ethanesulfonic acid or any pharmacogenomic effects on drug PK/PD. |
| popPK | Rehan_2023 | irrelevant | 0 | 0 | The paper describes a Sec61 inhibitor (KZR-8445) and its mechanism of action, not the pharmacokinetics of ethanesulfonic acid. |
| popPK | Schorr_2005 | irrelevant | 0 | 0 | The paper describes an in vitro assay for neutrophil elastase and does not report pharmacokinetic parameters for ethanesulfonic acid. |
| popPK | Schwach_2024 | irrelevant | 0 | 0 | The paper focuses on cardiotoxicity of anthracyclines (Doxorubicin, Aclarubicin, Amrubicin) in hPSC-derived cardiomyocytes and does not involve ethanesulfonic acid or its pharmacokinetics. |
| popPK | Scott_2025 | irrelevant | 0 | 0 | The paper describes a citizen science game for molecular design of VHL binders and contains no pharmacokinetic data for ethanesulfonic acid. |
| popPK | Shukla_2022 | irrelevant | 0 | 0 | The paper describes the mechanism of action of the antibiotic teixobactin on bacteria and does not contain any pharmacokinetic data for ethanesulfonic acid. |
| popPK | Singh_2025 | irrelevant | 0 | 0 | The paper describes the synthesis and biological evaluation of novel antitubercular compounds targeting the InhA enzyme, with no mention of ethanesulfonic acid or its pharmacokinetics. |
| popPK | Stapleton_1994 | irrelevant | 0 | 0 | The study focuses on the anti-inflammatory effects of HEPES and taurine, not the pharmacokinetics of ethanesulfonic acid (which is a different chemical entity). |
| popPK | Stevens_1997 | irrelevant | 0 | 0 | The paper is a structural and in-vitro enzymatic study of pyrimethamine derivatives where ethanesulfonic acid is used only as a counterion for salt formation, not as a subject drug for pharmacokinetic analysis. |
| popPK | Tayyaba_2022 | irrelevant | 0 | 0 | The paper is a phytochemical and pharmacological study of Artemisia brevifolia and does not report pharmacokinetic parameters for ethanesulfonic acid. |
| popPK | Thisted_2024 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of the antibody SNS-101, not ethanesulfonic acid. |
| popPK | Tonduru_2023 | irrelevant | 0 | 0 | The paper focuses on the design of prodrugs for glial cell delivery and does not report pharmacokinetic parameters for ethanesulfonic acid. |
| popPK | Trimble_1993 | irrelevant | 0 | 0 | The study investigates palmitate transport in rat renal vesicles and does not report pharmacokinetic parameters for ethanesulfonic acid. |
| popPK | Tu_2013 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and toxicity of monocrotaline, not ethanesulfonic acid. |
| popPK | Visconti_1999 | irrelevant | 0 | 0 | The paper studies the role of HEPES (a buffer) in hamster sperm capacitation and does not report pharmacokinetic parameters for ethanesulfonic acid. |
| popPK | Wani_2014 | irrelevant | 0 | 0 | The paper studies the mechanism of cell death in PC12 cells induced by Dichlorvos and is unrelated to the pharmacokinetics of ethanesulfonic acid. |
| popPK | Whiteley_2026 | irrelevant | 0 | 0 | The paper focuses on tuberculosis treatment in marmosets and does not mention ethanesulfonic acid or its pharmacokinetics. |
| popPK | Woods_1995 | irrelevant | 0 | 0 | The paper describes an in vitro ELISA assay for Cryptosporidium parvum and mentions HEPES (N-2-hydroxyethylpiperazine N'-2-ethanesulfonic acid) only as a buffer component, not as a subject drug for pharmacokinetic analysis. |
| popPK | Yu_1992 | irrelevant | 0 | 0 | The paper studies the physiological effects of mediators on canine tracheal smooth muscle, and ethanesulfonic acid is only mentioned as part of the buffer name (MES), not as a drug subject to pharmacokinetic analysis. |
| popPK | Yu_2014 | irrelevant | 0 | 0 | The paper is a mechanistic study on purinergic signaling in olfactory neurons and does not report pharmacokinetic parameters for ethanesulfonic acid. |
| popPK | Yue_2014 | irrelevant | 0 | 0 | The paper studies neurotrophic factors (VEGF-B and GDNF) in Parkinson's disease models and does not report pharmacokinetic parameters for ethanesulfonic acid. |
| popPK | Zhang_2013 | irrelevant | 0 | 0 | The paper studies the electrophysiological effects of the cannabinoid agonist WIN55212-2 on rat retinal ganglion cells and does not involve ethanesulfonic acid or its pharmacokinetics. |
| popPK | van_2016 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for imipenem, not ethanesulfonic acid. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bethanesulfonic_acid%5D&amp;body=Drug%3A%20ethanesulfonic_acid%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_ethanesulfonic_acid%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
