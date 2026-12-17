<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Efmoroctocog alfa&quot;}]"></div>

# Efmoroctocog alfa

- **generic name:** Efmoroctocog alfa
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB11607](https://go.drugbank.com/drugs/DB11607) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Efmoroctocog_alfa">Wikipedia</a></small></p>

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="CL across studies"><text x="190" y="14" font-size="12" font-weight="600">CL (L/h, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">0.1</text><line x1="365.0" y1="18" x2="365.0" y2="58" stroke="#ddd"/><text x="365.0" y="72" font-size="10" text-anchor="middle">1</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">10</text><text x="184" y="34.0" font-size="11" text-anchor="end">Allard_2020 · CL</text><circle cx="244.2" cy="30.0" r="4" fill="#ef6c00"><title>Allard_2020 · CL: 0.204 L/h</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Morfini_2024 · CL ·/kg</text><circle cx="467.6" cy="46.0" r="4" fill="#ef6c00"><title>Morfini_2024 · CL ·/kg: 3.856 L/h</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. ·/kg: given per kg in the paper, shown for a 70 kg adult. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: C6_cl_magnitude failed (ratio None)</sub> | [Allard_2020_reference](drugs/drug_efmoroctocog_alfa/EfmoroctocogAlfa_Allard2020_reference.md) | — | 2-compartment (no model) | 4 (+1 cov.) | Allard Q et al., Real Life Population Pharmacokinetics M…, Pharmaceutics (2020) | [10.3390/pharmaceutics12040380](https://doi.org/10.3390/pharmaceutics12040380) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Morfini_2024_reference](drugs/drug_efmoroctocog_alfa/EfmoroctocogAlfa_Morfini2024_reference.md) | — | 1-compartment (no model) | 2 | Morfini M et al., Pharmacokinetics of Efmoroctocog alfa b…, Journal of clinical medicine (2024) | [10.3390/jcm13174986](https://doi.org/10.3390/jcm13174986) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Teitel_2021_adynovate](drugs/drug_efmoroctocog_alfa/EfmoroctocogAlfa_Teitel2021_adynovate.md) | — | 1-compartment (no model) | 0 | Teitel J et al., Extended half-life factor VIII concentr…, Research and practice in th… (2021) | [10.1002/rth2.12476](https://doi.org/10.1002/rth2.12476) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [↳ eloctate](drugs/drug_efmoroctocog_alfa/EfmoroctocogAlfa_Teitel2021_eloctate.md) | — | 1-compartment (no model) | 0 |  |  |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 06:22 | 18:13 | 2/2/0 | 0/0/0 | 0/0/0 | 318,664/93,914 | einfracz / qwen3.8-27b | 9 | 4/5 | 9/0 | 0 |

## Coverage

- **PubMed hits:** 206 matched, 75 returned
- **screened:** 8  ·  **relevant:** 4
- **records:** 4  ·  extracted 0  ·  needs review 2  ·  rejected 2  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Berntorp_2016 | irrelevant | 0 | 0 | The study focuses on rFVIIIFc (a different drug) and conventional rFVIII, not efmoroctocog alfa. |
| popPK | Billerhart_2021 | irrelevant | 0 | 0 | The paper describes a CD47-targeted cancer immunogene therapy in mice and does not involve efmoroctocog_alfa or its pharmacokinetics. |
| popPK | Brantly_2024 | irrelevant | 0 | 0 | The study investigates INBRX-101 (an AAT-Fc fusion protein), not efmoroctocog alfa. |
| popPK | Bukkems_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of recombinant factor VIII-Fc fusion protein (Elocta), not efmoroctocog alfa. |
| popPK | Cao_2009 | irrelevant | 0 | 0 | The paper describes the construction and characterization of an anti-BAFF antibody, not the pharmacokinetics of efmoroctocog alfa. |
| popPK | Carcao_2019 | irrelevant | 0 | 0 | The study compares Eloctate (rFVIIa-Fc) and Adynovate (rFVIII-Fc), neither of which is efmoroctocog alfa (Hemlibra). |
| popPK | Chang_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of rFVIII-Fc (a different drug), not efmoroctocog alfa. |
| popPK | Chen_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of sDR5-Fc, not efmoroctocog_alfa. |
| popPK | Datta-Mannan_2015 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of Follistatin-Fc (FST-ΔHBS-Fc), not efmoroctocog alfa. |
| popPK | Davies_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of povetacicept, not efmoroctocog_alfa. |
| popPK | Derenne_2020 | irrelevant | 0 | 0 | The paper is an analytical method study on FTIR spectroscopy for glycosylation profiling of monoclonal antibodies and does not report pharmacokinetic parameters for efmoroctocog_alfa. |
| popPK | Diao_2014 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for recombinant factor IX Fc fusion protein (rFIXFc), not efmoroctocog alfa. |
| popPK | Dumont_2015 | irrelevant | 0 | 0 | The study evaluates recombinant factor VIII Fc fusion protein (rFVIIIFc), not efmoroctocog alfa. |
| popPK | Désage_2024 | irrelevant | 2 | 0 | The study reports residual FVIII:C activity levels (concentrations) rather than derived pharmacokinetic parameters like clearance, volume of distribution, or half-life. |
| popPK | Fang_2010 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of rhTNFR-Fc, not efmoroctocog alfa. |
| popPK | Filler_2007 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of murine p75-Fc and MP6-XT22 in mice, not efmoroctocog alfa. |
| popPK | Fischer_2017 | irrelevant | 0 | 0 | The study evaluates recombinant factor IX Fc fusion protein (rFIXFc), not efmoroctocog alfa. |
| popPK | Fuller_2021 | irrelevant | 0 | 0 | The paper describes the structural biology (cryo-EM) of BIVV001, not the pharmacokinetics of efmoroctocog alfa. |
| popPK | Greene_2018 | irrelevant | 0 | 0 | The paper describes the bioprocessing and purification of an Fc-fusion protein, not the pharmacokinetics of efmoroctocog alfa. |
| popPK | Gringeri_2015 | irrelevant | 0 | 0 | The paper discusses recombinant full-length FVIII (rAHF-PFM) and rFVIIIFc, not efmoroctocog alfa, and does not report specific PK parameters for the target drug. |
| popPK | Herbst_2009 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of AMG 386, not efmoroctocog alfa. |
| popPK | Hermans_2021 | irrelevant | 0 | 0 | The paper is a review of rFVIIIFc (Elocta/Eloctate), which is a different drug from efmoroctocog alfa (Hemlibra), and contains no quantitative PK parameters for the target drug. |
| popPK | Jiang_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of RC28-E, not efmoroctocog_alfa. |
| popPK | Karlan_2012 | irrelevant | 0 | 0 | The study investigates AMG 386 (trebananib) and paclitaxel, not efmoroctocog alfa. |
| popPK | Katragadda_2021 | irrelevant | 0 | 0 | The paper studies recombinant Factor VIII Fc fusion protein (rFVIIIFc), not efmoroctocog alfa. |
| popPK | Kim_2015 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of a recombinant human growth hormone Fc fusion protein (rhGH-Fc) in rats, not efmoroctocog alfa. |
| popPK | Kim_2019 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of GX-G3 (a G-CSF candidate) in rats, not efmoroctocog alfa. |
| popPK | Lakhani_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of SL-172154, not efmoroctocog_alfa. |
| popPK | Lissitchkov_2022 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for efanesoctocog alfa, not efmoroctocog alfa. |
| popPK | Liu_2015 | irrelevant | 0 | 0 | The paper is a review on antibody glycosylation and does not contain any data or parameters for efmoroctocog alfa. |
| popPK | Liu_2018 | irrelevant | 0 | 0 | The paper is a general review of monoclonal antibody pharmacokinetics and does not contain specific data for efmoroctocog alfa. |
| popPK | Liu_2018_2 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of ALT-803 (an IL-15 superagonist) in mice, not efmoroctocog alfa. |
| popPK | Luo_2024 | irrelevant | 0 | 0 | The paper describes a single-domain antibody for MET targeting in lung cancer, not the pharmacokinetics of efmoroctocog alfa. |
| popPK | Mahlangu_2014 | irrelevant | 0 | 0 | The study evaluates recombinant factor VIII Fc fusion protein (rFVIIIFc), not efmoroctocog alfa. |
| popPK | Mancuso_2014 | irrelevant | 0 | 0 | The paper discusses Fc-fusion technology for FVIII and FIX (rFVIIIFc and rFIXFc) and does not mention efmoroctocog alfa or provide any PK parameters for it. |
| popPK | Matějková_2013 | irrelevant | 0 | 0 | The study investigates erythropoietin-FC fusion protein and rhEPO in pigs, not efmoroctocog alfa. |
| popPK | McCaw_2014 | irrelevant | 0 | 0 | The paper describes a Protein A resin for protein purification and does not contain any pharmacokinetic data for efmoroctocog_alfa. |
| popPK | McCue_2015 | irrelevant | 0 | 0 | The paper describes the manufacturing process and quality control of rFVIIIFc, not the pharmacokinetics of efmoroctocog alfa. |
| popPK | McEneny-King_2021 | irrelevant | 0 | 0 | The study focuses on rFVIIIFc (a different extended half-life factor VIII product), not efmoroctocog alfa. |
| popPK | Moreland_1996 | irrelevant | 0 | 0 | The study investigates recombinant human tumor necrosis factor receptor (rhTNFR:Fc), not efmoroctocog alfa. |
| popPK | Neelakantan_2017_PAGE | irrelevant | 0 | 0 | The study describes the pharmacokinetics of recombinant factor VIII Fc fusion protein (rFVIIIFc), which is a different drug from efmoroctocog alfa. |
| popPK | Nestorov_2015 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of recombinant factor VIII Fc fusion protein (rFVIIIFc) and rFVIII, not efmoroctocog alfa. |
| popPK | Nummi_2022 | irrelevant | 0 | 0 | The study focuses on standard and extended half-life FVIII products (rFVIIIFc or rFVIII-PEG), not efmoroctocog alfa. |
| popPK | Ogungbenro_2017_PAGE | relevant | 8 | 0 | The paper describes a population PK model and design optimization for rFVIIIFc (efmoroctocog alfa) in humans, but it does not report specific numeric parameter values (CL, V, etc.), only the optimal sampling times and relative efficiencies. |
| popPK | Pei_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the AP25-Fc fusion protein (PSG4R), not efmoroctocog alfa. |
| popPK | Powell_2012 | irrelevant | 0 | 0 | The study investigates rFVIIIFc (a different drug), not efmoroctocog alfa. |
| popPK | Powell_2013 | irrelevant | 0 | 0 | The study investigates recombinant factor IX Fc fusion protein (rFIXFc), not efmoroctocog alfa. |
| popPK | Qi_2021 | irrelevant | 0 | 0 | The paper is a review of FcRn biology and IgG pharmacokinetics, with no mention of efmoroctocog alfa or its specific PK parameters. |
| popPK | Schafer_2017 | irrelevant | 0 | 0 | The paper is a review of recombinant Factor VIII Fc fusion protein (rFVIIIFc), which is a different drug from efmoroctocog alfa, and contains no quantitative PK parameters for the target drug. |
| popPK | Shah_2019 | irrelevant | 0 | 0 | The study evaluates BAY 94-9027 (Jivi), not efmoroctocog alfa (Eptacog alfa). |
| popPK | Shapiro_2012 | irrelevant | 0 | 0 | The study investigates recombinant factor IX-Fc (rFIXFc), not efmoroctocog alfa. |
| popPK | Shapiro_2014 | irrelevant | 0 | 0 | The study focuses on recombinant factor VIII Fc fusion protein (rFVIIIFc), not efmoroctocog alfa, and does not report specific PK parameters for the target drug. |
| popPK | Shapiro_2017 | irrelevant | 0 | 0 | The paper focuses on the efficacy of rFVIIIFc (efmoroctocog alfa) for treating bleeding episodes and does not report original quantitative pharmacokinetic parameters (CL, V, etc.) for the drug. |
| popPK | Siegemund_2021 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of OX40-blocking Anticalin proteins, not efmoroctocog alfa. |
| popPK | Spolski_2019 | irrelevant | 0 | 0 | The paper investigates the immunological role of IL-21 in MRSA clearance in mice and humans, containing no pharmacokinetic data for efmoroctocog_alfa. |
| popPK | Teitel_2021 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for Eloctate (rFVIII Fc) and Adynovate (rFVIII PEG), not efmoroctocog alfa. |
| popPK | Theocharides_2012 | irrelevant | 0 | 0 | The paper investigates SIRPα signaling in AML xenografts and does not involve efmoroctocog_alfa or any pharmacokinetic parameters. |
| popPK | Ungerer_2013 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and efficacy of Revacept (a GPVI-Fc fusion protein) in rabbits and mice, not efmoroctocog alfa. |
| popPK | Wang_2018 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Fc-apelin-13, not efmoroctocog_alfa. |
| popPK | Xiao_2021 | irrelevant | 0 | 0 | The paper is a review of biologics and drug delivery for immunotherapy and does not contain any pharmacokinetic data for efmoroctocog alfa. |
| popPK | Yang_2025 | irrelevant | 0 | 0 | The paper studies feline interferon-ω2-Fc, not efmoroctocog alfa. |
| popPK | Young_2015 | irrelevant | 0 | 0 | The study evaluates recombinant factor VIII Fc fusion protein (rFVIIIFc), not efmoroctocog alfa. |
| popPK | Yu_2019 | irrelevant | 0 | 0 | The study focuses on factor VIII products (Advate, Eloctate, Novoeight) and does not mention or report data for efmoroctocog alfa. |
| popPK | Yu_2020 | irrelevant | 0 | 0 | The study focuses on Adynovate and Eloctate (other factor VIII products), not efmoroctocog alfa. |
| popPK | Zanon_2025 | irrelevant | 0 | 0 | The study reports half-lives for other FVIII products (Advate, Elocta, Jivi, Esperoct) but does not report data for efmoroctocog alfa (Jivi is riximocog alfa, not efmoroctocog alfa). |
| popPK | van_2015 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of rFVIIIFc (a Factor VIII-Fc fusion protein) in mice, not efmoroctocog alfa. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Befmoroctocog_alfa%5D&amp;body=Drug%3A%20efmoroctocog_alfa%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_efmoroctocog_alfa%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-15 06:18 UTC</sub>
