<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Rhein&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Rhein_Li2019_reference&quot;,&quot;label&quot;:&quot;Li_2019_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_rhein/Rhein_Li2019_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false}]"></div>

# Rhein

- **generic name:** Rhein
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB13174](https://go.drugbank.com/drugs/DB13174) · **PubChem:** [CID 10168](https://pubchem.ncbi.nlm.nih.gov/compound/10168)
- **molar mass:** 284.2204 g/mol (C15H8O6) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Rhein_%28molecule%29">Wikipedia</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| rhein | parent | 284.22 | C15H8O6 | DrugBank | [10168](https://pubchem.ncbi.nlm.nih.gov/compound/10168) | Ren_2024, Zhu_2005 |
| aloe-emodin | metabolite | 270.24 | C15H10O5 | PubChem | [10207](https://pubchem.ncbi.nlm.nih.gov/compound/10207) | Ren_2024 |

## Start here

> **Li_2019_reference** — <span class="pk-badge pk-badge--neutral">Not simulated</span> review reference. [Run it in the simulator](drugs/drug_rhein/Rhein_Li2019_reference.md?tab=Simulation) · [record](drugs/drug_rhein/Rhein_Li2019_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="112" viewBox="0 0 560 112" role="img" aria-label="CL across studies"><text x="190" y="14" font-size="12" font-weight="600">CL (L/h, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="90" stroke="#ddd"/><text x="190.0" y="104" font-size="10" text-anchor="middle">1</text><line x1="306.7" y1="18" x2="306.7" y2="90" stroke="#ddd"/><text x="306.7" y="104" font-size="10" text-anchor="middle">10</text><line x1="423.3" y1="18" x2="423.3" y2="90" stroke="#ddd"/><text x="423.3" y="104" font-size="10" text-anchor="middle">100</text><line x1="540.0" y1="18" x2="540.0" y2="90" stroke="#ddd"/><text x="540.0" y="104" font-size="10" text-anchor="middle">1000</text><text x="184" y="34.0" font-size="11" text-anchor="end">Ren_2024 · CL</text><circle cx="238.0" cy="30.0" r="4" fill="#ef6c00"><title>Ren_2024 · CL: 2.58 L/h</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Ren_2024 · CL</text><circle cx="281.2" cy="46.0" r="4" fill="#ef6c00"><title>Ren_2024 · CL: 6.05 L/h</title></circle><text x="184" y="66.0" font-size="11" text-anchor="end">Ren_2024 · CL</text><circle cx="334.7" cy="62.0" r="4" fill="#ef6c00"><title>Ren_2024 · CL: 17.4 L/h</title></circle><text x="184" y="82.0" font-size="11" text-anchor="end">Li_2019 · CL/F</text><circle cx="468.6" cy="78.0" r="4" fill="#78909c"><title>Li_2019 · CL/F: 244.2 L/h</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="rat" data-age="unknown" data-status="Not simulated" data-sim="yes"></span><span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Li_2019_reference](drugs/drug_rhein/Rhein_Li2019_reference.md) | ▶ model + simulator | 1-compartment, oral | 2 | Li RR et al., Pharmacodynamics of Five Anthraquinones…, Molecules (Basel, Switzerla… (2019) | [10.3390/molecules24101898](https://doi.org/10.3390/molecules24101898) |
| <span class="pk-rf" hidden data-species="rat" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM popPK screen).">rat</span><br><sub>blocking: parameter(s) whose unit cannot belong to their code left out: 'Km (μM)' 16.9 μM…</sub><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Ren_2024_humans](drugs/drug_rhein/Rhein_Ren2024_humans.md) | — | nonlinear / manual (no model) | 3 | Ren Q et al., Physiologically based Kinetic Modeling-…, Journal of agricultural and… (2024) | [10.1021/acs.jafc.4c00969](https://doi.org/10.1021/acs.jafc.4c00969) |
| <span class="pk-rf" hidden data-species="rat" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM popPK screen).">rat</span><br><sub>blocking: parameter(s) whose unit cannot belong to their code left out: 'Km (μM)' 4.31 μM…</sub><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [↳ rats](drugs/drug_rhein/Rhein_Ren2024_rats.md) | — | nonlinear / manual (no model) | 3 |  |  |
| <span class="pk-rf" hidden data-species="rat" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM popPK screen).">rat</span><br><sub>blocking: parameter(s) whose unit cannot belong to their code left out: 'Km (μM)' 11.1 μM…</sub><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [↳ reference](drugs/drug_rhein/Rhein_Ren2024_reference.md) | — | nonlinear / manual (no model) | 3 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: parameter(s) whose unit cannot belong to their code left out: 'AUC(0-infinity)'…</sub><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Zhu_2005_reference](drugs/drug_rhein/Rhein_Zhu2005_reference.md) | — | 1-compartment (no model) | 5 | Zhu W et al., [The pharmacokinetics of rhein in 12 he…, Zhongguo Zhong yao za zhi =… (2005) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Li_2013_BT](drugs/drug_rhein/pd_Li_2013_BT.md) | body temperature (antipyretic effect) ← rhein · direct sigmoid Emax (Hill) effect | — | Li H et al., [Pharmacokinetic/pharmacodynamic modeli…, Zhongguo Zhong yao za zhi =… (2013) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Li_2013_NO](drugs/drug_rhein/pd_Li_2013_NO.md) | plasma NO concentration (anti-inflammatory effect) ← rhein · direct sigmoid Emax (Hill) effect | — | Li H et al., [Pharmacokinetic/pharmacodynamic modeli…, Zhongguo Zhong yao za zhi =… (2013) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Mian_1987_O2](drugs/drug_rhein/pd_Mian_1987_O2.md) | superoxide anion production ← rhein · inhibition effect | — | Mian M et al., Rhein: an anthraquinone that modulates…, The Journal of pharmacy and… (1987) | [10.1111/j.2042-7158.1987.tb05131.x](https://doi.org/10.1111/j.2042-7158.1987.tb05131.x) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from keyword rules on the title and abstract — no LLM answer yet).">in vitro</span> | [Rauf_2021_glycosidase_IC50](drugs/drug_rhein/pd_Rauf_2021_glycosidase_IC50.md) | α-glycosidase enzyme inhibition ← rhein · inhibition effect | — | Rauf A et al., In vitro α-glycosidase and urease enzym…, Natural product research (2021) | [10.1080/14786419.2020.1779264](https://doi.org/10.1080/14786419.2020.1779264) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from keyword rules on the title and abstract — no LLM answer yet).">in vitro</span> | [Rauf_2021_urease_IC50](drugs/drug_rhein/pd_Rauf_2021_urease_IC50.md) | urease enzyme inhibition ← rhein · inhibition effect | — | Rauf A et al., In vitro α-glycosidase and urease enzym…, Natural product research (2021) | [10.1080/14786419.2020.1779264](https://doi.org/10.1080/14786419.2020.1779264) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 0.95).">rat</span> | [Yang_2011_Isc](drugs/drug_rhein/pd_Yang_2011_Isc.md) | Cl(-) current (short-circuit current) ← rhein · direct sigmoid Emax (Hill) effect | — | Yang H et al., CFTR chloride channel as a molecular ta…, Acta pharmacologica Sinica (2011) | [10.1038/aps.2011.46](https://doi.org/10.1038/aps.2011.46) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-17 07:25 | 15:54 | 5/0/0 | 6/0/0 | 0/0/0 | 767,330/75,111 | einfracz / qwen4.0-35b | 8 | 0/8 | 8/0 | 0 |

## Coverage

- **PubMed hits:** 485 matched, 144 returned
- **screened:** 7  ·  **relevant:** 2
- **records:** 5  ·  extracted 1  ·  needs review 4  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_7 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Feng_2013.pdf` | Feng SX et al., Comparative pharmacokinetics of five rh…, Phytotherapy research : PTR (2013) | popPK | 7 | [10.1002/ptr.4890](https://doi.org/10.1002/ptr.4890) | [23180574](https://pubmed.ncbi.nlm.nih.gov/23180574) | The study reports PK parameters (Cmax, t1/2, AUC, CL) for rhein in rats using a two-compartment model, but the actual numeric values are not present in the provided evidence — they likely reside in tables/figures not included. |
| `Debord_1994.pdf` | Debord P et al., Influence of renal function on the phar…, European journal of drug me… (1994) | popPK | 6 | [10.1007/BF03188817](https://doi.org/10.1007/BF03188817) | [7957446](https://pubmed.ncbi.nlm.nih.gov/7957446) | The study reports PK of diacetylrhein (a prodrug of rhein) and mentions rhein clearance parameters, but the actual numeric PK values for rhein itself (CL, V, etc.) are not fully tabulated in the provided evidence; only AUC, t1/2, renal clearance, and availability for the prodrug are given, with rhein-specific values only partially described. |
| `Debord_1993.pdf` | Debord P et al., Influence of renal function on the phar…, Fundamental & clinical phar… (1993) | popPK | 5 | [10.1111/j.1472-8206.1993.tb01039.x](https://doi.org/10.1111/j.1472-8206.1993.tb01039.x) | [8294081](https://pubmed.ncbi.nlm.nih.gov/8294081) | The study reports PK of diacerein (a prodrug of rhein) and mentions clearance of rhein, but the actual numeric PK parameters for rhein itself (CL, V, etc.) are not explicitly tabulated in the provided evidence; only diacerein parameters and qualitative statements about rhein clearance are given. |
| `Li_2013.pdf` | Li H et al., [Pharmacokinetic/pharmacodynamic modeli…, Zhongguo Zhong yao za zhi =… (2013) | popPK | 5 |  | [23944041](https://pubmed.ncbi.nlm.nih.gov/23944041) | PK-PD study of rhein in rats after RD administration, but only PK-PD effect parameters (EC50, Emax) are given; actual PK disposition parameters (CL, V, t1/2 values) are mentioned qualitatively but no numeric values are present in the evidence. |
| `Wei_2015.pdf` | Wei Y et al., Effect of glycyrrhizic acid on rhein re…, Xenobiotica; the fate of fo… (2015) | popPK | 5 | [10.3109/00498254.2015.1043660](https://doi.org/10.3109/00498254.2015.1043660) | [26042455](https://pubmed.ncbi.nlm.nih.gov/26042455) | The study reports PK parameters (Vss, CL, Cmax, AUC) for rhein in rats, but the actual numeric values are not present in the provided evidence — only percentage changes are mentioned, with full values likely in tables/figures not included. |
| `Xie_2019.pdf` | Xie L et al., Development of an UHPLC-MS/MS method fo…, Journal of pharmaceutical a… (2019) | popPK | 5 | [10.1016/j.jpba.2019.07.001](https://doi.org/10.1016/j.jpba.2019.07.001) | [31288192](https://pubmed.ncbi.nlm.nih.gov/31288192) | The study measures pharmacokinetics of rhein (among other anthraquinones) in rats, but the provided evidence is only the abstract with no numeric PK parameter values (AUC, Cmax, t1/2, CL, etc.) reported. |
| `Zhu_2005.pdf` | Zhu W et al., [The pharmacokinetics of rhein in 12 he…, Zhongguo Zhong yao za zhi =… (2005) | popPK | 5 |  | [16381472](https://pubmed.ncbi.nlm.nih.gov/16381472) | Non-compartmental PK study of rhein in humans with numeric values (Cmax, tmax, t1/2, MRT, AUC) but no CL, V, or Q parameters reported. |

<sub>queue written 2026-12-17 07:18 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ablinger_2018 | irrelevant | 3 | 2 | The study reports only observed Cmax values (serum/urine) for rhein after topical diacerein in 2 pediatric patients and in vitro skin permeation data; no compartmental or population-PK disposition parameters (CL, V, Q, ka, half-life) are reported for rhein. |
| popPK | Alhadab_2019 | irrelevant | 0 | 0 | This paper studies sertraline pharmacokinetics in HIV-infected patients with cryptococcal meningitis; rhein is not mentioned or studied at all. |
| popPK | Badawi_2024 | irrelevant | 0 | 0 | This paper is about venetoclax pharmacokinetics in pediatric AML patients; rhein is not the study drug and does not appear in the evidence. |
| popPK | Bairdain_2015 | irrelevant | 0 | 0 | This paper is about surgical treatment of tracheobronchomalacia and has nothing to do with rhein or pharmacokinetics. |
| popPK | Barnard_1992 | irrelevant | 0 | 0 | This is an in-vitro antiviral activity study against HCMV with no pharmacokinetic or disposition parameters for rhein. |
| popPK | Bhatnagar_2024 | irrelevant | 0 | 0 | This paper is about upadacitinib pharmacokinetics in Crohn's disease, not rhein; rhein is not mentioned at all. |
| popPK | Blauvelt_2025 | irrelevant | 0 | 0 | This paper is about bimekizumab for plaque psoriasis and has no connection to rhein or its pharmacokinetics. |
| popPK | Boerngen_2026 | irrelevant | 0 | 0 | The paper studies ilunocitinib (a JAK inhibitor) in dogs; rhein is not mentioned or studied at all. |
| popPK | Bornstein_2024 | irrelevant | 0 | 0 | This paper studies BI 690517 (an aldosterone synthase inhibitor), not rhein; no pharmacokinetic parameters for rhein are reported. |
| popPK | Boulware_2010 | irrelevant | 0 | 0 | This paper is about HIV immune reconstitution inflammatory syndrome in cryptococcal meningitis; rhein is not mentioned or studied at all. |
| popPK | Braun_2009 | irrelevant | 0 | 0 | This paper studies rotigotine and oral contraceptives (ethinyloestradiol/levonorgestrel); rhein is not mentioned or studied at all. |
| popPK | Brecht_1991 | irrelevant | 0 | 0 | This paper studies apafant (WEB 2086), a PAF receptor antagonist, not rhein; no pharmacokinetic data for rhein are present. |
| popPK | Brode_1988 | irrelevant | 0 | 0 | This paper studies propafenone enantiomers, not rhein; rhein is not mentioned anywhere in the evidence. |
| popPK | Cawello_2016 | irrelevant | 0 | 0 | This paper is about rotigotine, not rhein; rhein is not mentioned anywhere in the study. |
| popPK | Chen_2018_2 | irrelevant | 4 | 1 | The study focuses on rhein amide derivatives (prodrugs) and their nanocrystals; PK parameters (AUC, Cmax) are mentioned qualitatively but no quantitative disposition values (CL, V, t1/2, ka) for rhein itself are provided in the evidence. |
| popPK | Chen_2023 | irrelevant | 0 | 0 | This is a synthetic chemistry and antifungal bioassay paper on rhein–amino acid ester conjugates as crop protectants; no pharmacokinetic or disposition parameters for rhein are reported. |
| popPK | De_1988 | irrelevant | 2 | 1 | This is a radiolabeled excretion and tissue distribution study reporting only recovery percentages, not quantitative PK parameters (CL, V, Q, ka, half-life) for rhein. |
| popPK | Debord_1993 | relevant | 5 | 4 | The study reports PK of diacerein (a prodrug of rhein) and mentions clearance of rhein, but the actual numeric PK parameters for rhein itself (CL, V, etc.) are not explicitly tabulated in the provided evidence; only diacerein parameters and qualitative statements about rhein clearance are given. |
| popPK | Escuriola_2019 | irrelevant | 0 | 0 | This paper is about nonacog beta pegol and rFIXFc in hemophilia B; rhein is not mentioned or studied at all. |
| popPK | Farkas_2022 | irrelevant | 0 | 0 | This paper studies brivaracetam pharmacokinetics in pediatric epilepsy patients; rhein is not mentioned or studied at all. |
| popPK | Feng_2013 | relevant | 7 | 2 | The study reports PK parameters (Cmax, t1/2, AUC, CL) for rhein in rats using a two-compartment model, but the actual numeric values are not present in the provided evidence — they likely reside in tables/figures not included. |
| popPK | Feng_2024 | irrelevant | 0 | 0 | Rhein is used as a nanozyme material for wound healing, not as a drug in any pharmacokinetic study; no PK parameters are reported. |
| popPK | Fischer_2024 | irrelevant | 0 | 0 | This paper is about oxidation profiling of monoclonal antibodies and has nothing to do with rhein or its pharmacokinetics. |
| popPK | Gisondi_2026 | irrelevant | 0 | 0 | This paper is about bimekizumab for psoriasis and has no connection to rhein or any pharmacokinetic parameters. |
| popPK | Hu_2021 | irrelevant | 0 | 0 | This is an in-vitro pharmacodynamic study on anti-inflammatory effects in RAW264.7 macrophages; no pharmacokinetic parameters (CL, V, Q, ka, half-life) are reported for rhein. |
| popPK | Humpert_2020 | irrelevant | 0 | 0 | This paper concerns dexamethasone resorption after bariatric surgery and has nothing to do with rhein; no pharmacokinetic parameters for rhein are reported. |
| popPK | Jarvis_2022 | irrelevant | 0 | 0 | This paper is about liposomal amphotericin B for cryptococcal meningitis and has nothing to do with rhein or its pharmacokinetics. |
| popPK | Kaiser_2023 | irrelevant | 0 | 0 | This is a review about anti-VEGF agents for wet AMD; rhein is not mentioned or studied at all. |
| popPK | Kang_2008 | irrelevant | 0 | 0 | This paper studies anti-proliferative/estrogenic effects of compounds from Rheum palmatum on breast cancer cell lines; rhein is merely one isolated compound tested for cytotoxicity, with no pharmacokinetic parameters reported. |
| popPK | Keller_2014 | irrelevant | 0 | 0 | This paper is about inhalation toxicity of ceria nanoparticles, not pharmacokinetics of rhein; rhein is not mentioned at all. |
| popPK | Keller_2024 | irrelevant | 0 | 0 | This paper is about BI 836880, a VEGF/Ang-2 bispecific nanobody; rhein is not mentioned or studied anywhere in the paper. |
| popPK | Khatri_2019 | irrelevant | 0 | 0 | This paper is about risankizumab (a monoclonal antibody for psoriasis), not rhein; no rhein data present. |
| popPK | Klein_2018 | irrelevant | 0 | 0 | This paper is about brivaracetam, not rhein; rhein is not mentioned at all. |
| popPK | Klünder_2018 | irrelevant | 0 | 0 | This paper is about upadacitinib pharmacokinetics, not rhein; rhein is not studied or mentioned as the subject drug. |
| popPK | Koeppel_2020 | irrelevant | 0 | 0 | This paper is about predicting local spread of the SARS-CoV-2/COVID-19 epidemic in Heidelberg and has nothing to do with rhein or pharmacokinetics. |
| popPK | Kropeit_2015 | irrelevant | 0 | 0 | This paper studies lacosamide, not rhein; rhein is not mentioned anywhere in the evidence. |
| popPK | Kukreja_2025 | irrelevant | 0 | 0 | The paper studies BI 1595043, a vanin inhibitor, and has no connection to rhein whatsoever. |
| popPK | La_1989 | irrelevant | 1 | 0 | This is a clinical pharmacodynamic study of rhein's effects on renal function and eicosanoid metabolism in CHF patients; no pharmacokinetic disposition parameters (CL, V, Q, ka, half-life) are reported. |
| popPK | Lang_1988 | irrelevant | 4 | 1 | The paper describes PK of rhein in rats but the provided evidence contains no numeric parameter values (CL, V, t½, ka, etc.) — only qualitative descriptions. |
| popPK | Leiberich_2018 | irrelevant | 0 | 0 | This paper studies carprofen pharmacokinetics in white rhinoceros; rhein is not the subject drug and does not appear in the evidence. |
| popPK | Leiberich_2019 | irrelevant | 0 | 0 | This paper studies enrofloxacin pharmacokinetics in white rhinoceros; rhein is not mentioned or studied anywhere in the provided evidence. |
| popPK | Li_2013 | relevant | 5 | 2 | PK-PD study of rhein in rats after RD administration, but only PK-PD effect parameters (EC50, Emax) are given; actual PK disposition parameters (CL, V, t1/2 values) are mentioned qualitatively but no numeric values are present in the evidence. |
| popPK | Li_2017 | irrelevant | 3 | 1 | Rhein is only one component of a multi-component rhubarb extract; no quantitative PK parameters (CL, V, Q, ka, half-life) for rhein are reported in the provided evidence. |
| popPK | Li_2019 | relevant | 6 | 2 | Rhein PK parameters (t1/2, Tmax, Cmax, MRT, V/F, CL/F) are reported in Table 2, but the actual numeric values in that table are not present in the provided evidence — only garbled column headers appear. |
| popPK | Li_2021 | irrelevant | 1 | 0 | This is a narrative review of rhein's pharmacological activities, safety, and pharmacokinetics with no original quantitative PK parameter values reported. |
| popPK | Liu_2018 | irrelevant | 0 | 0 | This paper studies rotigotine pharmacokinetics, not rhein; rhein is not mentioned anywhere in the evidence. |
| popPK | Liu_2020 | irrelevant | 2 | 1 | This is an in vitro cytotoxicity and in silico reverse dosimetry study focused on liver toxicity assessment; no quantitative PK parameters (CL, V, Q, ka) for rhein are reported in the provided evidence. |
| popPK | Locatelli_2018 | irrelevant | 0 | 0 | This paper is about hemodiafiltration vs hemodialysis mortality outcomes in DOPPS patients; rhein is not studied at all and no pharmacokinetic parameters are reported. |
| popPK | May_2015 | irrelevant | 0 | 0 | This paper studies lacosamide CSF-to-serum penetration in epilepsy patients; rhein is not mentioned or studied at all. |
| popPK | Mensing_2017 | irrelevant | 0 | 0 | This paper studies population PK of direct-acting antivirals (paritaprevir, ombitasvir, dasabuvir, ritonavir, ribavirin) for hepatitis C; rhein is not the subject drug and is not mentioned anywhere in the evidence. |
| popPK | Menter_2022 | irrelevant | 0 | 0 | This study is about adalimumab (a biosimilar switching trial) and has nothing to do with rhein. |
| popPK | Merola_2025 | irrelevant | 0 | 0 | This paper is about bimekizumab for psoriasis (skin and nail clearance); rhein is not mentioned or studied at all. |
| popPK | Moschetti_2018 | irrelevant | 0 | 0 | This paper studies BI 425809, a glycine transporter 1 inhibitor; rhein is not mentioned or studied anywhere in the evidence. |
| popPK | Mottaghipisheh_2026 | irrelevant | 0 | 0 | This is an environmental monitoring study of contaminants in the Rhine River; "rhein" refers to the river, not the drug compound, and no pharmacokinetic parameters are reported. |
| popPK | Nader_2017 | irrelevant | 0 | 0 | This paper is about adalimumab pharmacokinetics in hidradenitis suppurativa; rhein is not mentioned or studied at all. |
| popPK | Nicolas_1998 | irrelevant | 3 | 1 | This is a narrative review of diacerein/rhein pharmacokinetics with no original quantitative PK parameter values (no CL, V, Q, ka reported as numbers); only qualitative descriptions and a half-life range (~7-8 h) without accompanying volume or clearance values. |
| popPK | Niessen_2025 | irrelevant | 0 | 0 | This paper studies two PROTACs (ARV-110 and ARV-471) in rats; rhein is not mentioned or studied anywhere in the evidence. |
| popPK | Norris_2017 | irrelevant | 0 | 0 | This paper is about idarucizumab immunogenicity and its PK/PD; rhein is not mentioned or studied at all. |
| popPK | Ouyang_2023 | irrelevant | 0 | 0 | Rhein is used only as an antiviral efficacy comparator against SARS-CoV-2; no pharmacokinetic or disposition parameters are reported. |
| popPK | Pang_2020 | irrelevant | 0 | 0 | This paper is about risankizumab (a monoclonal antibody for psoriasis) and has nothing to do with rhein. |
| popPK | Powderly_2021 | irrelevant | 0 | 0 | This paper is about budigalimab (an anti-PD-1 antibody), not rhein; rhein is not mentioned anywhere in the study. |
| popPK | Putri_2016 | irrelevant | 0 | 0 | The study is about pramipexole bioequivalence; "Rhein" appears only as part of the manufacturer's location (Ingelheim am Rhein, Germany), not as a drug. |
| popPK | Reguzova_2024 | irrelevant | 0 | 0 | This paper is about an Orf virus-based SARS-CoV-2 vaccine; rhein is not mentioned or studied in any pharmacokinetic context. |
| popPK | Reinhardt_2023 | irrelevant | 0 | 0 | This paper is about tau protein cleavage by caspase-2 and CHIP-mediated degradation in neurodegenerative disease; rhein is not mentioned or studied at all. |
| popPK | Rhein_2019 | irrelevant | 0 | 0 | This paper is about sertraline for HIV-associated cryptococcal meningitis; rhein is not the study drug and no pharmacokinetic parameters for rhein are reported. |
| popPK | Rosenbrock_2018 | irrelevant | 0 | 0 | The paper studies BI 425809, a GlyT1 inhibitor, and has nothing to do with rhein. |
| popPK | Schirmer_2019 | irrelevant | 0 | 0 | This is a review on anticoagulation and antiplatelet therapy in CKD patients; rhein is not mentioned and no pharmacokinetic parameters are reported. |
| popPK | Schlachter_2026 | irrelevant | 0 | 0 | This paper is about atogepant, not rhein; rhein is not mentioned anywhere in the study. |
| popPK | Schlagenhauf_2011 | irrelevant | 0 | 0 | This paper is about mefloquine pharmacokinetics in children, not rhein; rhein is not mentioned at all. |
| popPK | Schnappauf_2025 | irrelevant | 0 | 0 | This paper is about DNASE2 splice site variants causing type I interferonopathy; rhein is not mentioned at all and no pharmacokinetic data are present. |
| popPK | Schulze_2025 | irrelevant | 0 | 0 | This paper studies BI 690517 (vicadrostat), an aldosterone synthase inhibitor; rhein is not mentioned or studied anywhere in the evidence. |
| popPK | Seilitz_2026 | irrelevant | 0 | 0 | This paper is about environmental monitoring of the River Rhine (suspended particulate matter contamination screening), not about the pharmacokinetics of the drug rhein; no PK parameters are reported. |
| popPK | Shia_2011 | irrelevant | 4 | 1 | The study reports PK of anthraquinones (including rhein) from a herbal decoction in rats, but no quantitative PK parameter values (CL, V, t1/2, AUC) are present in the provided evidence — only qualitative descriptions of tissue distribution and metabolite forms. |
| popPK | Silva_2025 | irrelevant | 0 | 0 | This paper studies senolytic therapy (Navitoclax) in a HFpEF rat model; rhein is not mentioned or studied as a drug, and no pharmacokinetic parameters are reported. |
| popPK | Sobolevsky_2025 | irrelevant | 0 | 0 | The paper is about roxadustat excretion in urine, not rhein; no pharmacokinetic parameters for rhein are reported. |
| popPK | Strober_2025 | irrelevant | 0 | 0 | This paper is about bimekizumab for psoriasis and has no connection to rhein or its pharmacokinetics whatsoever. |
| popPK | Su_2020 | irrelevant | 0 | 0 | This is a review of chrysophanol (not rhein) pharmacology; no quantitative PK parameters for rhein are reported. |
| popPK | Suleiman_2019 | irrelevant | 0 | 0 | This paper is about risankizumab (an anti-IL-23 monoclonal antibody), not rhein; rhein is not mentioned anywhere in the study. |
| popPK | Sun_2016 | irrelevant | 3 | 1 | The study measures rhein plasma concentrations after rhubarb decoction administration in rats but no quantitative PK parameters (CL, V, Q, ka, half-life, or compartmental model) are reported in the evidence; only AUC differences are mentioned qualitatively without numeric values. |
| popPK | Tan_2019 | irrelevant | 0 | 0 | This is an in-vitro PK-PD correlation study using SVM on PC12 cells; no quantitative pharmacokinetic disposition parameters (CL, V, Q, ka, half-life) for rhein are reported. |
| popPK | Thakre_2024 | irrelevant | 0 | 0 | This paper is about risankizumab in ulcerative colitis, not rhein; rhein is not mentioned anywhere in the study. |
| popPK | Tsortouktzidis_2019 | irrelevant | 0 | 0 | This paper studies acylpeptide hydrolase variants and their impact on valproic acid metabolism; rhein is not mentioned or studied at all. |
| popPK | Vasilogianni_2025 | irrelevant | 0 | 0 | This is a narrative review on cancer-specific systems parameters for PBPK modeling in oncology; rhein is not the subject drug and no quantitative PK parameters are reported. |
| popPK | Wagner_2021 | irrelevant | 0 | 0 | This paper is about SARS-CoV-2 infection of endothelial cells and has nothing to do with rhein or pharmacokinetics. |
| popPK | Wang_2021 | irrelevant | 1 | 0 | This is a narrative review of anthraquinone pharmacokinetics with no original quantitative PK parameter values (CL, V, Q, ka) for rhein reported in the evidence. |
| popPK | Wang_2021_2 | irrelevant | 1 | 0 | Rhein is used as a drug-binding moiety in a dendrimer for doxorubicin delivery; no PK parameters for rhein as a subject drug are reported. |
| popPK | Wang_2023 | irrelevant | 1 | 0 | Rhein is only mentioned as a co-existing anthraquinone in the herbal extract; the PK study is entirely about emodin, with no PK parameters reported for rhein. |
| popPK | Wang_2024 | irrelevant | 0 | 0 | This is an antifungal study testing rhein's activity against Phytophthora capsici (a plant pathogen); no pharmacokinetic parameters or disposition data are reported. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | Rhein is only a structural component of a novel idebenone-rhein conjugate (4c); no pharmacokinetic or disposition parameters for rhein are reported. |
| popPK | Warren_2025 | irrelevant | 0 | 0 | This paper is about bimekizumab for plaque psoriasis and has nothing to do with rhein or its pharmacokinetics. |
| popPK | Wei_2015 | relevant | 5 | 2 | The study reports PK parameters (Vss, CL, Cmax, AUC) for rhein in rats, but the actual numeric values are not present in the provided evidence — only percentage changes are mentioned, with full values likely in tables/figures not included. |
| popPK | Wermke_2025 | irrelevant | 0 | 0 | This paper is about obrixtamig (BI 764532), a DLL3/CD3 T-cell engager, and has nothing to do with rhein. |
| popPK | Weymann_1989 | irrelevant | 0 | 0 | This paper studies the metabolism of gallopamil, not rhein; rhein is not mentioned at all in the evidence. |
| popPK | Xiao_2020 | irrelevant | 2 | 0 | This is a narrative review summarizing pharmacokinetics and metabolism of rhein; no original quantitative PK parameter values are presented in the evidence. |
| popPK | Xie_2019 | relevant | 5 | 1 | The study measures pharmacokinetics of rhein (among other anthraquinones) in rats, but the provided evidence is only the abstract with no numeric PK parameter values (AUC, Cmax, t1/2, CL, etc.) reported. |
| popPK | Yan_2007 | irrelevant | 1 | 0 | This is an analytical method development/validation paper (HPLC with fluorescence detection) for quantifying anthraquinones in rat plasma; no pharmacokinetic parameters (CL, V, Q, ka, half-life) are reported. |
| popPK | Yan_2008 | relevant | 4 | 2 | The study reports PK parameters (Cmax, AUC, T1/2) for rhein in rats, but the actual numeric values are not present in the provided evidence — they appear to be in tables/figures not included here. |
| popPK | Yang_2011 | irrelevant | 0 | 0 | This is a mechanistic/in-vitro study on CFTR chloride channel activation by rhein, not a pharmacokinetic study; no disposition parameters (CL, V, Q, ka, half-life) are reported. |
| popPK | Yi_2018 | irrelevant | 3 | 1 | Rhein is only one of 10 components of a multi-herb formula (YCHD) studied in ANIT-cholestatic rats; no quantitative PK parameters (CL, V, Q, ka, t½) for rhein are reported in the provided evidence, and any such values appear to reside in figures/tables not included. |
| popPK | Zanders_2026 | irrelevant | 0 | 0 | This is a narrative review on cellular senescence, inflammaging, and cardiovascular disease with no pharmacokinetic data or quantitative disposition parameters for rhein. |
| popPK | Zapotocka_2022 | irrelevant | 0 | 0 | This paper is about a hemophilia monitoring app (florio HAEMO) and has nothing to do with rhein or its pharmacokinetics. |
| popPK | Zeymer_2019 | irrelevant | 0 | 0 | This paper is about anticoagulation in atrial fibrillation with CKD; rhein is not mentioned at all and no pharmacokinetic parameters are reported. |
| popPK | Zhang_2014 | irrelevant | 0 | 0 | Rhein is used only as an internal standard for quantifying aurantio-obtusin; no PK parameters for rhein are reported. |
| popPK | de_1988_2 | irrelevant | 1 | 0 | This is a radiolabelled metabolism/balance study reporting only recovery percentages and tissue distribution, with no quantitative PK parameters (CL, V, Q, ka, half-life) for rhein. |
| popPK | de_1993 | irrelevant | 1 | 0 | This is a narrative review of anthranoid metabolism with no quantitative PK parameter values (CL, V, Q, ka, half-life) reported for rhein. |
| popPK | de_2026 | irrelevant | 0 | 0 | This paper studies empagliflozin and MSCs in diabetic kidney disease; rhein is not the study drug and no pharmacokinetic parameters are reported. |
| popPK | van_2025 | irrelevant | 0 | 0 | This paper studies BI 1839100, a TRPA1 antagonist, and has nothing to do with rhein. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Brhein%5D&amp;body=Drug%3A%20rhein%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_rhein%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-17 07:18 UTC</sub>
