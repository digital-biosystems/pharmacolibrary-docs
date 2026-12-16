<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Chondrus crispus&quot;}]"></div>

# Chondrus crispus

- **generic name:** Chondrus crispus
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14367](https://go.drugbank.com/drugs/DB14367) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Chondrus_crispus">Wikipedia</a></small></p>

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
| 2026-12-13 01:30 | 6:27 | 0/0/0 | 0/0/0 | 0/0/0 | 270,923/13,823 | einfracz / qwen3.8-27b | 3 | 1/2 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 227 matched, 109 returned
- **screened:** 4  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Wang_2024.pdf` | Wang J et al., Pharmacokinetics, tissue distribution,…, International journal of bi… (2024) | popPK | 9 | [10.1016/j.ijbiomac.2024.130725](https://doi.org/10.1016/j.ijbiomac.2024.130725) | [38490394](https://pubmed.ncbi.nlm.nih.gov/38490394) | The study reports quantitative pharmacokinetic parameters (MTD, clearance, peak time) for carrageenan (chondrus crispus) in mice. |
| `Khan_2022.pdf` | Khan MS et al., Anti-inflammatory potential of spectros…, Pakistan journal of pharmac… (2022) | pd | 4 |  | [36789814](https://www.ncbi.nlm.nih.gov/pubmed/36789814) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-13 01:30 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abbas_2017 | irrelevant | 0 | 0 | The study investigates hydroxyethyl cellulose bioconjugates of salicylic acid and aspirin, not chondrus_crispus. |
| popPK | Alavi_2018 | irrelevant | 0 | 0 | The study focuses on the formulation and release characteristics of sumatriptan succinate using k-carrageenan/chitosan as a delivery vehicle, and does not report pharmacokinetic parameters for chondrus crispus. |
| popPK | Aliabadi_2002 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of marbofloxacin in cattle, not chondrus_crispus. |
| popPK | Alli_2023 | irrelevant | 0 | 0 | The paper is a clinical trial protocol for a carrageenan mouthwash to prevent HPV infection, not a pharmacokinetic study of chondrus_crispus. |
| popPK | Anuța_2025 | irrelevant | 0 | 0 | The paper studies ibuprofen buccal eutectogels and does not mention chondrus crispus or report its pharmacokinetic parameters. |
| popPK | Asano_1992 | irrelevant | 0 | 0 | The paper investigates immunological responses to a helminth infection and carrageenan treatment, not the pharmacokinetics of chondrus_crispus. |
| popPK | Assim_2024 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of andrographolide, not chondrus_crispus. |
| popPK | Atmaca_2022 | irrelevant | 0 | 0 | The paper is a general review of marine-derived polysaccharides in drug delivery systems and contains no specific pharmacokinetic data for chondrus_crispus. |
| popPK | Badraoui_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Allium subhirsutum, not chondrus_crispus. |
| popPK | Bairwa_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of 11-keto-β-boswellic acid (KBA), not chondrus_crispus. |
| popPK | Balasubramaniyam_2026 | irrelevant | 0 | 0 | The paper is a narrative review of antiviral activity (IC50) of marine compounds, not a pharmacokinetic study, and does not report disposition parameters for chondrus crispus. |
| popPK | Basit_2022 | irrelevant | 0 | 0 | The study focuses on Justicia adhatoda leaf extract and does not investigate the pharmacokinetics of chondrus_crispus. |
| popPK | Bowles_1989 | irrelevant | 0 | 0 | The paper is an immunology study on Rhodococcus equi infection in mice and does not involve the drug chondrus_crispus or pharmacokinetic parameters. |
| popPK | Caetano_2024 | irrelevant | 0 | 0 | This is a narrative review of antimicrobial treatments for chronic rhinosinusitis and does not report pharmacokinetic parameters for chondrus_crispus. |
| popPK | Chedid_2017 | irrelevant | 0 | 0 | The paper studies the anti-inflammatory mechanisms of vasoactive intestinal peptide in monocytes and rats, containing no pharmacokinetic data for chondrus_crispus. |
| popPK | Cárdenas_2024 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of 6-methylcoumarin in rats, not chondrus_crispus. |
| popPK | De_2017 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of grapiprant (an EP4 receptor inhibitor), not chondrus_crispus. |
| popPK | Delis_2010 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of amoxicillin in sheep, not chondrus_crispus. |
| popPK | Dong_2025 | irrelevant | 0 | 0 | The paper is a review of antiviral properties of marine polysaccharides and does not report any pharmacokinetic parameters for chondrus_crispus. |
| popPK | Durgashivaprasad_2014 | irrelevant | 0 | 0 | The study focuses on the anti-inflammatory activity of novel 2,5-disubstituted-1,3,4-oxadiazoles and does not involve chondrus_crispus or report its pharmacokinetic parameters. |
| popPK | Dziubina_2026 | irrelevant | 0 | 0 | The paper studies DSZ-13 and DSZ-19 derivatives, not chondrus_crispus. |
| popPK | Earp_2008 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for dexamethasone, not for chondrus_crispus. |
| popPK | Feng_2025 | irrelevant | 0 | 0 | The paper studies Aspirin Eugenol Ester for ferroptosis in vascular endothelial cells and does not report pharmacokinetic parameters for chondrus_crispus. |
| popPK | Gao_2005 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of scutellarin, not chondrus_crispus. |
| popPK | Gong_2025 | irrelevant | 0 | 0 | The study focuses on a drug delivery system for a soybean peptide in a zebrafish model and does not report pharmacokinetic parameters for chondrus crispus (κ-carrageenan) as a subject drug. |
| popPK | Ho_2024 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of MIV-150 within a carrageenan-based formulation, not the pharmacokinetics of chondrus crispus (carrageenan) itself. |
| popPK | Holder_1993 | irrelevant | 0 | 0 | The study investigates the immunological effects of OK-432 in burned mice, not the pharmacokinetics of chondrus_crispus. |
| popPK | Inic-Kanada_2018 | irrelevant | 0 | 0 | The study evaluates the antimicrobial efficacy of carrageenan against Chlamydia trachomatis in vitro and in guinea pigs, not the pharmacokinetic parameters of chondrus_crispus. |
| popPK | Iorio_1987 | irrelevant | 0 | 0 | The study focuses on natural antitumor resistance in mice and does not involve chondrus_crispus or its pharmacokinetics. |
| popPK | Isobe_2023 | irrelevant | 0 | 0 | The paper studies the drug Tedizolid, not chondrus_crispus. |
| popPK | Jain_2021 | irrelevant | 0 | 0 | The study focuses on diclofenac sodium, not chondrus_crispus, and reports no PK parameters for the target drug. |
| popPK | Jim_2025 | irrelevant | 0 | 0 | The paper is a review of marine-derived polysaccharides in general (including carrageenan, which is derived from Chondrus crispus) and does not report specific quantitative pharmacokinetic parameters for Chondrus crispus. |
| popPK | Kajikawa_2014 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of midazolam in rats, not chondrus_crispus. |
| popPK | Kassam_2024 | irrelevant | 0 | 0 | The study reports HPV viral load data in response to carrageenan use, not pharmacokinetic parameters for chondrus_crispus. |
| popPK | Kassam_2025 | irrelevant | 0 | 0 | The paper studies HPV infection clearance (virological) and explicitly mentions carrageenan-gel (chondrus_crispus source) only in the context of the trial name, without providing any pharmacokinetic parameters for the drug. |
| popPK | Kawakita_1987 | irrelevant | 0 | 0 | The study focuses on the immunological effects of shosaiko-to on bacterial infection in mice and does not report pharmacokinetic parameters for chondrus_crispus. |
| popPK | Khan_2022_2 | irrelevant | 0 | 0 | The study focuses on pentazocine, not chondrus_crispus, which is not the subject drug. |
| popPK | Khanna_2000 | irrelevant | 0 | 0 | The study focuses on the synthesis and pharmacological activity of COX-2 inhibitors, not the pharmacokinetics of chondrus crispus. |
| popPK | Khotimchenko_2020 | irrelevant | 0 | 0 | The paper is a review of carrageenan's antitumor properties and does not report quantitative pharmacokinetic parameters for chondrus_crispus. |
| popPK | Koenighofer_2014 | irrelevant | 0 | 0 | The study is a clinical trial assessing the therapeutic efficacy of carrageenan for the common cold and does not report pharmacokinetic parameters (e.g., CL, V, ka) for chondrus crispus or carrageenan. |
| popPK | Kuang_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ginsenoside compound K, not chondrus crispus. |
| popPK | Kulshreshtha_2015 | irrelevant | 0 | 0 | The paper describes the chemical composition and in-vitro antiviral activity of seaweed extracts, not pharmacokinetic parameters. |
| popPK | Kuskov_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of indomethacin (an NSAID), not chondrus crispus. |
| popPK | Lakhrem_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of a sulfated polysaccharide derived from *Codium tomentosum*, not *Chondrus crispus*. |
| popPK | Landoni_1995 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for ketoprofen in calves, not for chondrus_crispus. |
| popPK | Laurie_2021 | irrelevant | 0 | 0 | The paper is a narrative review of carrageenan's anti-HPV activity, not a pharmacokinetic study of chondrus_crispus. |
| popPK | Laurie_2023 | irrelevant | 0 | 0 | The study assesses the clinical efficacy of a carrageenan gel for HPV clearance, not the pharmacokinetic disposition of chondrus_crispus. |
| popPK | Laurie_2024 | irrelevant | 0 | 0 | The study focuses on viral load reduction of HPV and does not report pharmacokinetic parameters for chondrus_crispus. |
| popPK | Leal_2024 | irrelevant | 0 | 0 | The study focuses on the antioxidant and anti-inflammatory properties of coumarins (1,2-benzopyrone, umbelliferone, esculetin) and does not investigate chondrus_crispus or report any pharmacokinetic parameters for it. |
| popPK | Lees_1998 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of tolfenamic acid, not chondrus_crispus. |
| popPK | Li_2023 | irrelevant | 0 | 0 | The paper studies pharmacokinetics of alkaloids in Fuzi (Aconitum carmichaelii), not chondrus_crispus. |
| popPK | Lopez-Anaya_1994 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of aspirin in rats, not chondrus_crispus. |
| popPK | Lukić_1975 | irrelevant | 0 | 0 | The study investigates immunological tolerance to bovine gamma-globulin in mice and does not involve chondrus_crispus. |
| popPK | Magaña_2015 | irrelevant | 0 | 0 | The study concerns the pharmacokinetics of gold nanoparticles, not the drug chondrus_crispus, and carrageenan is used only as an agent to block the reticuloendothelial system. |
| popPK | Maher_2011 | irrelevant | 0 | 0 | The study focuses on a TRPV1 antagonist (JNJ-39729209), not chondrus_crispus, and contains no PK data for the target drug. |
| popPK | Mancillas-Quiroz_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of a curcumin/L-arginine co-amorphous formulation, not chondrus crispus. |
| popPK | Marr_1998 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of fenleuton in ponies, not chondrus crispus. |
| popPK | Martins_2021 | irrelevant | 0 | 0 | The paper is a mechanistic pain study in mice involving PKCε and ALDH2, unrelated to chondrus_crispus pharmacokinetics. |
| popPK | McKellar_1994 | irrelevant | 0 | 0 | The study reports pharmacokinetics for carprofen in dogs, not for the subject drug chondrus_crispus. |
| popPK | Miglioli_1993 | irrelevant | 0 | 0 | The study concerns gentamicin, not chondrus_crispus, and carrageenan is only used to induce pleural exudate as an animal model tool, not as the subject drug. |
| popPK | Moakes_2021 | irrelevant | 0 | 0 | The study focuses on the formulation and antiviral properties of a nasal spray for SARS-CoV-2 in vitro, with no pharmacokinetic data or mention of chondrus crispus. |
| popPK | Mukubwa_2025 | irrelevant | 0 | 0 | The paper focuses on the formulation and in vitro release characteristics of an Efavirenz (EFV) nanocapsule/hydrogel system, containing no pharmacokinetic parameters for chondrus_crispus. |
| popPK | Mukubwa_2025_2 | irrelevant | 0 | 0 | The study focuses on the formulation and in-vitro release of Efavirenz using chitosan and carrageenan, not on the pharmacokinetics of chondrus_crispus. |
| popPK | Mumuni_2014 | irrelevant | 0 | 0 | The study evaluates ibuprofen, not chondrus_crispus. |
| popPK | Müller_1997 | irrelevant | 0 | 0 | The study investigates pulmonary clearance of a bacterial pathogen (Pasteurella multocida) in pigs, not the pharmacokinetic parameters of the drug chondrus_crispus. |
| popPK | Novakova_2003 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of 125I-PLA-b-PEO block copolymers, not chondrus_crispus. |
| popPK | Owens_1995 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ketoprofen, not chondrus_crispus. |
| popPK | Paull_2024 | irrelevant | 0 | 0 | The paper focuses on astodrimer sodium and carrageenan nasal sprays for viral barrier effects, not the pharmacokinetics of chondrus crispus. |
| popPK | Pelligand_2012 | irrelevant | 0 | 0 | The paper describes a tissue cage model for inflammation in cats and reports pharmacokinetics of ketoprofen, not chondrus_crispus. |
| popPK | Pelligand_2014 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for robenacoxib and ketoprofen, not chondrus_crispus. |
| popPK | Pereira_2021 | irrelevant | 0 | 0 | The paper is a review of the neuroprotective properties of seaweed diets and does not report any quantitative pharmacokinetic parameters (CL, V, etc.) for chondrus_crispus. |
| popPK | Perino_2019 | irrelevant | 0 | 0 | The study evaluates the safety and antiviral efficacy of a carrageenan-based microbicide, not the pharmacokinetic parameters of chondrus_crispus. |
| popPK | Raafat_2020 | irrelevant | 0 | 0 | The paper investigates Fumaria officinalis, not chondrus_crispus. |
| popPK | Rodrigues_2023 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of articaine (a local anesthetic), not chondrus_crispus. |
| popPK | Rodríguez-Cal_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of naproxen, not chondrus_crispus. |
| popPK | Ronca_1998 | irrelevant | 0 | 0 | The study investigates chondroitin sulfate, which is a different chemical entity from the subject drug chondrus_crispus (Irish moss). |
| popPK | Rose_2010 | irrelevant | 0 | 0 | The paper studies sEH inhibitors, not chondrus_crispus. |
| popPK | Rossi_2006 | irrelevant | 0 | 0 | The paper describes a mechanistic study on CDK inhibitors and inflammation in mice, with no mention of chondrus_crispus or any pharmacokinetic parameters. |
| popPK | Said_2024 | irrelevant | 0 | 0 | The study focuses on Lornoxicam (LRX) and does not mention chondrus_crispus. |
| popPK | Santos_2012 | irrelevant | 0 | 0 | The study focuses on a diclofenac prodrug and does not involve chondrus_crispus. |
| popPK | Schleicher_2001 | irrelevant | 0 | 0 | The paper describes a pathophysiology study on acute pancreatitis in opossums and does not report any pharmacokinetic parameters for chondrus_crispus. |
| popPK | Shathish_2014 | irrelevant | 0 | 0 | The paper studies the immunomodulatory and anticancer effects of Solanum muricatum, not the pharmacokinetics of chondrus_crispus. |
| popPK | Siddique_2024 | irrelevant | 0 | 0 | The paper focuses on the design and anti-inflammatory evaluation of new synthetic compounds, not the pharmacokinetics of chondrus_crispus. |
| popPK | Sidhu_2005 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of tolfenamic acid in calves, not chondrus_crispus. |
| popPK | Teleshova_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of griffithsin, not chondrus_crispus (carrageenan), which is merely the delivery vehicle. |
| popPK | Thomsen_1983 | irrelevant | 0 | 0 | The paper studies the immunology of lymphocytic choriomeningitis virus infection in mice using carrageenan, with no pharmacokinetic data for chondrus_crispus. |
| popPK | Wang_2019 | irrelevant | 0 | 0 | The study focuses on the anti-inflammatory and analgesic activity of cedrol polymorphs in mice, not the pharmacokinetics of chondrus_crispus. |
| popPK | White_2010 | irrelevant | 0 | 0 | The paper describes optical imaging probes for bacterial infection in mice and does not involve the drug chondrus_crispus or its pharmacokinetics. |
| popPK | Wijayanti_2026 | irrelevant | 0 | 0 | The paper studies carbon dots from banana peel, not the drug chondrus_crispus, and explicitly states that pharmacokinetic studies are still needed. |
| popPK | Xi_2021 | irrelevant | 0 | 0 | The paper is a review of nasal delivery systems for COVID-19 and mentions carrageenan only in the context of traditional medicine, providing no pharmacokinetic parameters for chondrus_crispus. |
| popPK | Xia_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of anatabine in rodents, not chondrus_crispus. |
| popPK | Yu_2024 | irrelevant | 0 | 0 | The study focuses on 3-n-butylphthalide derivatives, not chondrus_crispus, and contains no pharmacokinetic data for the target drug. |
| popPK | Zhang_2007 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of indomethacin, not chondrus_crispus. |
| popPK | van_2011 | irrelevant | 0 | 0 | The paper is a review of pediatric pain assessment endpoints and does not contain any pharmacokinetic data for chondrus_crispus. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bchondrus_crispus%5D&amp;body=Drug%3A%20chondrus_crispus%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_chondrus_crispus%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
