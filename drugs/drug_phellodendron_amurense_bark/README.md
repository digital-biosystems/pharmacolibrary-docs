<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Phellodendron amurense bark&quot;}]"></div>

# Phellodendron amurense bark

- **generic name:** Phellodendron amurense bark
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14370](https://go.drugbank.com/drugs/DB14370) · **PubChem:** none

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub> | [Rodríguez-Fernández_2022_reference](drugs/drug_phellodendron_amurense_bark/PhellodendronAmurenseBark_RodrguezFernndez2022_reference.md) | — | 3-compartment (no model) | 6 | Rodríguez-Fernández K et al., Impact of Pharmacokinetic and Pharmacod…, Pharmaceutics (2022) | [10.3390/pharmaceutics14030654](https://doi.org/10.3390/pharmaceutics14030654) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-14 17:19 | 33:35 | 0/1/0 | 0/0/0 | 0/0/0 | 1,309,161/87,738 | einfracz / qwen3.8-27b | 47 | 33/13 | 47/0 | 0 |

## Coverage

- **PubMed hits:** 1213 matched, 265 returned
- **screened:** 44  ·  **relevant:** 0
- **records:** 1  ·  extracted 0  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_18 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Chigutsa_2018.pdf` | Chigutsa E et al., Exposure-Response Modeling to Character…, Journal of clinical pharmac… (2018) | pd | 5 | [10.1002/jcph.1268](https://doi.org/10.1002/jcph.1268) | [29878382](https://www.ncbi.nlm.nih.gov/pubmed/29878382) | metadata signals extractable PD data (Exposure-Response) |
| `Eylenbosch_2026.pdf` | Eylenbosch A et al., Population pharmacokinetic-pharmacodyna…, The Journal of investigativ… (2026) | pd | 5 | [10.1016/j.jid.2026.06.1285](https://doi.org/10.1016/j.jid.2026.06.1285) | [42419628](https://www.ncbi.nlm.nih.gov/pubmed/42419628) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Hu_2011.pdf` | Hu C et al., Informative dropout modeling of longitu…, Journal of pharmacokinetics… (2011) | pd | 5 | [10.1007/s10928-011-9191-7](https://doi.org/10.1007/s10928-011-9191-7) | [21327538](https://www.ncbi.nlm.nih.gov/pubmed/21327538) | metadata signals extractable PD data (exposure-response) |
| `Hu_2018.pdf` | Hu C et al., A comprehensive evaluation of exposure-…, Journal of pharmacokinetics… (2018) | pd | 5 | [10.1007/s10928-018-9581-1](https://doi.org/10.1007/s10928-018-9581-1) | [29549540](https://www.ncbi.nlm.nih.gov/pubmed/29549540) | metadata signals extractable PD data (exposure-response) |
| `Hu_2022.pdf` | Hu C et al., Improving categorical endpoint longitud…, Journal of pharmacokinetics… (2022) | pd | 5 | [10.1007/s10928-021-09796-3](https://doi.org/10.1007/s10928-021-09796-3) | [34800232](https://www.ncbi.nlm.nih.gov/pubmed/34800232) | metadata signals extractable PD data (exposure-response) |
| `Hutmacher_2007.pdf` | Hutmacher MM et al., Modeling the exposure-response relation…, Journal of clinical pharmac… (2007) | pd | 5 | [10.1177/0091270006295062](https://doi.org/10.1177/0091270006295062) | [17244775](https://www.ncbi.nlm.nih.gov/pubmed/17244775) | metadata signals extractable PD data (exposure-response) |
| `Kerbusch_2020.pdf` | Kerbusch T et al., Exposure-response characterisation of t…, British journal of clinical… (2020) | pd | 5 | [10.1111/bcp.14280](https://doi.org/10.1111/bcp.14280) | [32162721](https://www.ncbi.nlm.nih.gov/pubmed/32162721) | metadata signals extractable PD data (Exposure-response) |
| `Lebwohl_2019.pdf` | Lebwohl M et al., Use of dose-exposure-response relations…, Journal of the European Aca… (2019) | pd | 5 | [10.1111/jdv.15668](https://doi.org/10.1111/jdv.15668) | [31077471](https://www.ncbi.nlm.nih.gov/pubmed/31077471) | metadata signals extractable PD data (exposure-response) |
| `Suleiman_2020.pdf` | Suleiman AA et al., Exposure-Response Relationships for the…, Clinical pharmacokinetics (2020) | pd | 5 | [10.1007/s40262-019-00829-2](https://doi.org/10.1007/s40262-019-00829-2) | [31667790](https://www.ncbi.nlm.nih.gov/pubmed/31667790) | metadata signals extractable PD data (Exposure-Response) |
| `Wiczling_2010.pdf` | Wiczling P et al., Pharmacokinetics and pharmacodynamics o…, Journal of clinical pharmac… (2010) | pd | 5 | [10.1177/0091270009349376](https://doi.org/10.1177/0091270009349376) | [19934031](https://www.ncbi.nlm.nih.gov/pubmed/19934031) | metadata signals extractable PD data (PK/PD) |
| `Zhiwei_2025.pdf` | Zhiwei L et al., Physiologically Based Pharmacokinetic/P…, Journal of clinical pharmac… (2025) | pd | 5 | [10.1002/jcph.70056](https://doi.org/10.1002/jcph.70056) | [40464650](https://www.ncbi.nlm.nih.gov/pubmed/40464650) | metadata signals extractable PD data (PharmacodynamicModel) |
| `Miller_1989.pdf` | Miller C et al., Guinea pig epidermis generates putative…, Lipids (1989) | pd | 4 | [10.1007/BF02544068](https://doi.org/10.1007/BF02544068) | [2559281](https://www.ncbi.nlm.nih.gov/pubmed/2559281) | metadata signals extractable PD data (IC50) |
| `Schmid_2018.pdf` | Schmid FF et al., A standardized method based on pigmente…, ALTEX (2018) | pd | 4 | [10.14573/altex.1712211](https://doi.org/10.14573/altex.1712211) | [29697852](https://www.ncbi.nlm.nih.gov/pubmed/29697852) | metadata signals extractable PD data (IC50) |
| `Tuominen_1992.pdf` | Tuominen M et al., Effects of Calaguala and an active prin…, Planta medica (1992) | pd | 4 | [10.1055/s-2006-961472](https://doi.org/10.1055/s-2006-961472) | [1438589](https://www.ncbi.nlm.nih.gov/pubmed/1438589) | metadata signals extractable PD data (IC50) |
| `Wan_2016.pdf` | Wan LS et al., Three Minor Diterpenoids with Three Car…, Organic letters (2016) | pd | 4 | [10.1021/acs.orglett.6b00787](https://doi.org/10.1021/acs.orglett.6b00787) | [27075046](https://www.ncbi.nlm.nih.gov/pubmed/27075046) | metadata signals extractable PD data (IC50) |
| `Zang_2016.pdf` | Zang YN et al., Use of a dose-response model to guide f…, International journal of cl… (2016) | pd | 4 | [10.5414/CP202486](https://doi.org/10.5414/CP202486) | [26709597](https://www.ncbi.nlm.nih.gov/pubmed/26709597) | metadata signals extractable PD data (Emax) |
| `Bendriss_1996.pdf` | Bendriss EK et al., Inhibition of caffeine metabolism by 5-…, British journal of clinical… (1996) | pgx | 7 | [10.1046/j.1365-2125.1996.33311.x](https://doi.org/10.1046/j.1365-2125.1996.33311.x) | [8735685](https://www.ncbi.nlm.nih.gov/pubmed/8735685) | metadata signals extractable PGX data (CYP1A2, PK/PD-context) |
| `Sathe_2021.pdf` | Sathe AG et al., Therapeutic Protein Drug Interaction Po…, Journal of clinical pharmac… (2021) | pgx | 7 | [10.1002/jcph.1744](https://doi.org/10.1002/jcph.1744) | [32960975](https://www.ncbi.nlm.nih.gov/pubmed/32960975) | metadata signals extractable PGX data (CYP1A2, PK/PD-context) |

<sub>queue written 2026-12-14 17:17 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Abd_2013 | not_relevant | 0 | 0 | The paper discusses mycophenolate, not phellodendron_amurense_bark. |
| popPK | Abernethy_1989 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of 5-fluorouracil, not phellodendron_amurense_bark. |
| popPK | Abhishek_2022 | irrelevant | 0 | 0 | The paper is a clinical trial regarding methotrexate and COVID-19 vaccine response, containing no data for phellodendron_amurense_bark. |
| popPK | Abji_2020 | irrelevant | 0 | 0 | The paper studies CXCL10 biomarkers in psoriatic arthritis and does not involve phellodendron_amurense_bark or pharmacokinetics. |
| PGx | Ahmed_2025 | not_relevant | 0 | 0 | The paper studies methotrexate, not phellodendron_amurense_bark. |
| PGx | Almeida-Silva_2026 | not_relevant | 0 | 0 | The paper discusses ustekinumab for psoriasis and does not mention phellodendron_amurense_bark or any pharmacogenomic effects. |
| popPK | Ando_2026 | irrelevant | 0 | 0 | The paper is a clinical study on psoriasis treatment response and contains no pharmacokinetic data for phellodendron_amurense_bark. |
| PGx | Antonatos_2021 | not_relevant | 0 | 0 | The paper discusses pharmacogenetics of anti-TNF therapy, not phellodendron_amurense_bark. |
| PGx | Aterido_2016 | not_relevant | 0 | 0 | The paper investigates genetic pathways associated with psoriasis risk and does not mention phellodendron_amurense_bark or any pharmacokinetic/pharmacodynamic parameters. |
| popPK | Azam_2007 | irrelevant | 0 | 0 | The paper studies the pharmacodynamics of PAP-1 in a rat model of dermatitis and does not report pharmacokinetic parameters for phellodendron_amurense_bark. |
| popPK | Bauer_1999 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the antibody hu1124, not phellodendron_amurense_bark. |
| popPK | Benda_2010 | irrelevant | 0 | 0 | The paper is a methodological study on dose-finding for psoriasis and does not report pharmacokinetic parameters for phellodendron_amurense_bark. |
| PGx | Bendriss_1996 | not_relevant | 0 | 0 | The paper studies the interaction between caffeine and 5-methoxypsoralen, not the pharmacogenomics of Phellodendron amurense bark. |
| PGx | Berna-Rico_2023 | not_relevant | 0 | 0 | The paper reviews pharmacogenomics for psoriasis treatments (e.g., methotrexate, anti-TNF) and does not mention Phellodendron amurense bark. |
| popPK | Billard_1995 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for 8-methoxypsoralen, not phellodendron_amurense_bark. |
| popPK | Bohanec_2009 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of leflunomide and its metabolite A77 1726, not phellodendron_amurense_bark. |
| PGx | Bohanec_2009 | not_relevant | 0 | 0 | The paper investigates the pharmacogenomics of leflunomide, not phellodendron_amurense_bark. |
| popPK | Bruin_2017 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for secukinumab, not phellodendron_amurense_bark. |
| PGx | Bruin_2019 | not_relevant | 0 | 0 | The paper investigates a drug-drug interaction (secukinumab and midazolam) and does not involve phellodendron_amurense_bark or pharmacogenomic variants. |
| PGx | Bui_2024 | not_relevant | 0 | 0 | The paper reviews psoriasis genetics and does not mention phellodendron_amurense_bark or its pharmacokinetics/pharmacodynamics. |
| PGx | Carboni_2012 | not_relevant | 0 | 0 | The paper discusses vitamin D and VDR polymorphisms, not phellodendron_amurense_bark. |
| popPK | Chandran_2023 | irrelevant | 0 | 0 | The paper is a pharmacodynamic biomarker study of filgotinib in psoriatic arthritis and does not report pharmacokinetic parameters for phellodendron_amurense_bark. |
| popPK | Chen_2022 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for guselkumab, not phellodendron_amurense_bark. |
| popPK | Chigutsa_2018 | irrelevant | 0 | 0 | no_text gate: only 191 chars of text extracted (&lt; 400) |
| popPK | Chronaiou_2017 | irrelevant | 0 | 0 | The paper is an MRI imaging study for psoriatic arthritis and contains no pharmacokinetic data for phellodendron_amurense_bark. |
| popPK | Coates_2024 | irrelevant | 0 | 0 | The paper is a clinical efficacy study of guselkumab for psoriatic arthritis and contains no pharmacokinetic data for phellodendron_amurense_bark. |
| popPK | Coffey_2026 | irrelevant | 0 | 0 | The paper describes the identification of a PDE4 inhibitor (LT-104A) from leoligin analogues and contains no pharmacokinetic data for phellodendron_amurense_bark. |
| popPK | Coppers_2025 | irrelevant | 0 | 0 | The paper is a clinical study on hand function in rheumatoid and psoriatic arthritis patients and contains no pharmacokinetic data for phellodendron_amurense_bark. |
| popPK | Coutant_2023 | irrelevant | 0 | 0 | The paper is a white paper on therapeutic protein drug interactions and does not contain any pharmacokinetic data for phellodendron_amurense_bark. |
| popPK | Dash_2018 | irrelevant | 0 | 0 | The paper is a review of the pharmacokinetics of ponesimod, not phellodendron_amurense_bark. |
| PGx | Dello_2021 | not_relevant | 0 | 0 | The paper discusses dimethyl fumarate, not phellodendron_amurense_bark. |
| popPK | Endres_2014 | irrelevant | 0 | 0 | The paper reports population pharmacokinetics for brodalumab, not phellodendron_amurense_bark. |
| popPK | Eylenbosch_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of secukinumab, not phellodendron_amurense_bark. |
| popPK | Eylenbosch_2026_2 | irrelevant | 0 | 0 | The paper is a review on biologic therapies in dermatology and does not contain any pharmacokinetic data for phellodendron_amurense_bark. |
| PGx | Eylenbosch_2026_2 | not_relevant | 0 | 0 | The paper discusses biologic therapies in dermatology and does not mention phellodendron_amurense_bark or specific pharmacogenomic effects on its PK/PD. |
| popPK | Fagni_2024 | irrelevant | 0 | 0 | The study investigates molecular imaging of entheses in psoriasis patients and does not involve phellodendron_amurense_bark or pharmacokinetic parameters. |
| PGx | Fan_2021 | not_relevant | 0 | 0 | The paper studies the effect of ANxA6 polymorphisms on Methotrexate efficacy, not Phellodendron amurense bark. |
| PGx | Fedota_2018 | not_relevant | 0 | 0 | The paper studies methotrexate, not phellodendron_amurense_bark. |
| PGx | Foulkes_2015 | not_relevant | 0 | 0 | The paper discusses pharmacogenomics in psoriasis therapies and does not mention phellodendron_amurense_bark. |
| popPK | Garbayo-Salmons_2026 | irrelevant | 0 | 0 | The paper is a clinical case-control study on hidradenitis suppurativa and arthritis, containing no pharmacokinetic data for phellodendron_amurense_bark. |
| PGx | Georgakopoulos_2017 | not_relevant | 0 | 0 | The paper is a clinical case report on psoriasis management and does not mention phellodendron_amurense_bark or any pharmacogenomic effects. |
| popPK | Gleeson_2026 | irrelevant | 0 | 0 | The paper is a clinical efficacy study of upadacitinib for palmoplantar pustulosis and contains no pharmacokinetic data for phellodendron_amurense_bark. |
| popPK | Gu_2024 | irrelevant | 0 | 0 | The paper focuses on PDE4 inhibitors derived from Magnolia biondii for atopic dermatitis in mice and does not involve phellodendron_amurense_bark or its pharmacokinetics. |
| popPK | Guo_2018 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of cyclosporine A and its carrier protein, not phellodendron_amurense_bark. |
| PGx | Hao_2011 | not_relevant | 0 | 0 | The paper studies the metabolism and toxicity of PAP-1, not phellodendron_amurense_bark, and does not report pharmacogenomic effects. |
| popPK | He_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of IBI112 (an IL-23 monoclonal antibody), not phellodendron_amurense_bark. |
| PGx | Heath_2018 | not_relevant | 0 | 0 | The paper reviews tazarotene and acitretin, not phellodendron_amurense_bark. |
| popPK | Hermann_1988 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ciclosporin, not phellodendron_amurense_bark. |
| popPK | Hong_2025 | irrelevant | 0 | 0 | The paper describes the discovery of RIPK3 inhibitors for psoriasis treatment and does not involve phellodendron_amurense_bark or its pharmacokinetics. |
| popPK | Hu_2011 | irrelevant | 0 | 0 | The study focuses on ustekinumab in psoriasis patients and does not involve phellodendron_amurense_bark. |
| popPK | Hu_2014 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of guselkumab, not phellodendron_amurense_bark. |
| popPK | Hu_2017 | irrelevant | 0 | 0 | The paper studies guselkumab in psoriasis patients and does not involve phellodendron_amurense_bark. |
| popPK | Hu_2018 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and exposure-response of guselkumab, not phellodendron_amurense_bark. |
| popPK | Hu_2022 | irrelevant | 0 | 0 | The paper focuses on exposure-response modeling for ustekinumab in psoriasis, not the pharmacokinetics of phellodendron_amurense_bark. |
| popPK | Hughes_2022 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for brepocitinib, not phellodendron_amurense_bark. |
| PGx | Husson_2020 | not_relevant | 0 | 0 | The paper studies the efficacy of biologics in psoriasis and does not mention phellodendron_amurense_bark or any pharmacogenomic effects. |
| popPK | Hutmacher_2007 | irrelevant | 0 | 0 | no_text gate: only 135 chars of text extracted (&lt; 400) |
| popPK | Jackson_2022 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for ixekizumab, not phellodendron_amurense_bark. |
| PGx | Jalali-Najafabadi_2021 | not_relevant | 0 | 0 | The paper focuses on genetic risk prediction for psoriatic arthritis and does not involve phellodendron_amurense_bark or its pharmacokinetics/pharmacodynamics. |
| popPK | Jauslin_2019 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for tildrakizumab, not phellodendron_amurense_bark. |
| popPK | Jett_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of tapinarof, not phellodendron_amurense_bark. |
| PGx | Jones_2019 | not_relevant | 0 | 0 | The paper reviews vitamin D analogues and does not mention phellodendron_amurense_bark or pharmacogenomic effects. |
| PGx | Julià_2016 | not_relevant | 0 | 0 | The paper discusses pharmacogenomics of anti-TNF therapy in psoriasis, not phellodendron_amurense_bark. |
| popPK | Jungo_2016 | irrelevant | 0 | 0 | The paper is a clinical registry study on psoriasis treatment outcomes (PASI/DLQI) and does not contain any pharmacokinetic data for phellodendron_amurense_bark. |
| PGx | Jäger_2024 | not_relevant | 0 | 0 | The paper focuses on the metabolic potential of a reconstructed human skin model and does not report pharmacogenomic effects on the PK/PD of phellodendron_amurense_bark. |
| popPK | Kamel_1988 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of methotrexate, not phellodendron_amurense_bark. |
| PGx | Kemény_2026 | not_relevant | 0 | 0 | The text is an editorial highlight on psoriasis and skin diseases, with no mention of phellodendron_amurense_bark or its pharmacokinetics/pharmacodynamics. |
| popPK | Kerbusch_2020 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and exposure-response of tildrakizumab, not phellodendron_amurense_bark. |
| popPK | Khatri_2020 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics and exposure-response of risankizumab, not phellodendron_amurense_bark. |
| PGx | Kim_2022 | not_relevant | 0 | 0 | The paper studies psoriasis treatment response and does not mention phellodendron_amurense_bark or its pharmacokinetics/pharmacodynamics. |
| popPK | Koc_2026 | irrelevant | 0 | 0 | The paper is a clinical epidemiology study on psoriatic arthritis management definitions and does not report pharmacokinetic parameters for phellodendron_amurense_bark. |
| popPK | Konishi_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for DMB-3115 (a biosimilar of ustekinumab), not for phellodendron_amurense_bark. |
| PGx | Kubota_2020 | not_relevant | 0 | 0 | The paper discusses genetic variants associated with psoriasis risk and ERRFI1 gene expression, but does not mention phellodendron_amurense_bark or any pharmacokinetic/pharmacodynamic parameters of a drug. |
| popPK | Kudo_2014 | irrelevant | 0 | 0 | The paper describes the design and structure-activity relationships of vitamin D receptor ligands, not the pharmacokinetics of phellodendron_amurense_bark. |
| popPK | Lam_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ustekinumab, not phellodendron_amurense_bark. |
| PGx | Lebwohl_2016 | not_relevant | 0 | 0 | The paper discusses psoriasis therapy and pharmacogenomics in general but does not mention phellodendron_amurense_bark or specific PK/PD effects of gene variants on this drug. |
| popPK | Lebwohl_2019 | irrelevant | 0 | 0 | no_text gate: only 125 chars of text extracted (&lt; 400) |
| popPK | Lee_2020 | irrelevant | 0 | 0 | The paper is a phytochemical and in-vitro pharmacological study on Qing Dai (Strobilanthes cusia) isolates, not a pharmacokinetic study of Phellodendron amurense bark. |
| popPK | Li_2008 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of LFA3Ig fusion protein, not phellodendron_amurense_bark. |
| popPK | Li_2017 | irrelevant | 0 | 0 | The paper discusses statistical methods for the Hill model and does not contain any pharmacokinetic data for phellodendron_amurense_bark. |
| popPK | Li_2022 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the monoclonal antibody AK111, not for phellodendron_amurense_bark. |
| PGx | Li_2024 | not_relevant | 0 | 0 | The paper reports a clinical case of psoriasis treatment with secukinumab and acitretin, containing no data on phellodendron_amurense_bark or pharmacogenomic effects. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of adalimumab (a monoclonal antibody), not phellodendron_amurense_bark. |
| PGx | Liew_2015 | not_relevant | 0 | 0 | The paper discusses MTHFR polymorphism and folate metabolism, not the pharmacokinetics or pharmacodynamics of Phellodendron amurense bark. |
| popPK | Liu_2023 | irrelevant | 0 | 0 | The study focuses on secukinumab, a different drug, and does not report pharmacokinetic parameters for phellodendron_amurense_bark. |
| popPK | Liu_2026 | irrelevant | 0 | 0 | The study focuses on IL-17 A inhibitors (secukinumab, ixekizumab, bimekizumab) for psoriasis and does not involve phellodendron_amurense_bark. |
| popPK | Lott_2017 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for ponesimod, not phellodendron_amurense_bark. |
| popPK | Lundblad_2015 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the monoclonal antibody NNC0109-0012, not phellodendron_amurense_bark. |
| popPK | Ma_2018 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for tofacitinib, not phellodendron_amurense_bark. |
| popPK | Ma_2023 | irrelevant | 0 | 0 | The paper describes the discovery of PDE4 inhibitors via virtual screening and biological evaluation, with no mention of phellodendron_amurense_bark or its pharmacokinetics. |
| popPK | Maier_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for cedirogant, not phellodendron_amurense_bark. |
| popPK | Maleki_2024 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of brepocitinib, not phellodendron_amurense_bark. |
| PGx | Mao_2023 | not_relevant | 0 | 0 | The paper investigates the pharmacogenomic effect of HLA-Cw*06 on Methotrexate (MTX) response in psoriasis, not on the pharmacokinetics or pharmacodynamics of Phellodendron amurense bark. |
| popPK | McInnes_2017 | irrelevant | 0 | 0 | The paper reports clinical efficacy and safety of secukinumab in psoriatic arthritis, not pharmacokinetic parameters for phellodendron_amurense_bark. |
| PGx | Mechtcheriakova_2007 | not_relevant | 0 | 0 | The paper discusses sphingosine 1-phosphate metabolism and inflammation, not the pharmacokinetics or pharmacodynamics of Phellodendron amurense bark. |
| popPK | Mehrbod_2012 | irrelevant | 0 | 0 | The paper investigates the antiviral activity of HESA-A against influenza in vitro and does not study the pharmacokinetics of Phellodendron amurense bark. |
| popPK | Meng_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for xeligekimab, not phellodendron_amurense_bark. |
| PGx | Menon_2018 | not_relevant | 0 | 0 | The paper discusses epidermal lamellar bodies and skin barrier functions, with no mention of phellodendron_amurense_bark or pharmacogenomics. |
| popPK | Menon_2025 | irrelevant | 0 | 0 | The study focuses on the exposure-response relationship of tofacitinib, not phellodendron_amurense_bark. |
| popPK | Micheal_2021 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of methoxsalen, not phellodendron_amurense_bark. |
| PGx | Mirghani_2022 | not_relevant | 0 | 0 | The paper discusses genetic risk scores for diagnosing psoriasis and does not involve the drug Phellodendron amurense bark or its pharmacokinetic/pharmacodynamic parameters. |
| PGx | Morrow_2003 | not_relevant | 0 | 0 | The provided text is a title or headline about psoriasis and does not contain any information regarding pharmacogenomics, pharmacokinetics, pharmacodynamics, or Phellodendron amurense bark. |
| popPK | Mostafa_2017 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of adalimumab, not phellodendron_amurense_bark. |
| PGx | Murdaca_2017 | not_relevant | 0 | 0 | The paper discusses pharmacogenomics for etanercept, not phellodendron_amurense_bark. |
| PGx | Muñoz-Aceituno_2024 | not_relevant | 0 | 0 | The paper studies pharmacogenomics of secukinumab, not phellodendron_amurense_bark. |
| PGx | Nauck_2021 | not_relevant | 0 | 0 | The paper reviews GLP-1 receptor agonists for type 2 diabetes and does not mention phellodendron_amurense_bark or specific pharmacogenomic effects on its PK/PD parameters. |
| popPK | Nestorov_2004 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for etanercept, not phellodendron_amurense_bark. |
| popPK | Nguyen_2021 | irrelevant | 0 | 0 | The paper is a clinical trial evaluating a mind-body intervention for psoriasis and rheumatoid arthritis, containing no pharmacokinetic data for phellodendron_amurense_bark. |
| popPK | Niedźwiedź_2026 | irrelevant | 0 | 0 | The paper is a cross-sectional study on psoriasis seasonality and UV exposure, containing no pharmacokinetic data for phellodendron_amurense_bark. |
| popPK | Okubo_2021 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for apremilast, not phellodendron_amurense_bark. |
| popPK | Oliveira_2023 | irrelevant | 0 | 0 | The study investigates the in vitro bioactivity of Thymus mastichina and Cistus ladanifer, not the pharmacokinetics of Phellodendron amurense bark. |
| popPK | Ooi_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of BI 730357, not phellodendron_amurense_bark. |
| popPK | Orbai_2024 | irrelevant | 0 | 0 | The paper is a clinical study on psoriatic arthritis autoantigens (SOX-5) and contains no pharmacokinetic data for phellodendron_amurense_bark. |
| PGx | Osmola-Mańkowska_2018 | not_relevant | 0 | 0 | The paper discusses genetic polymorphisms in psoriasis and response to biologic therapies, but does not mention phellodendron_amurense_bark or its pharmacokinetics/pharmacodynamics. |
| PGx | Ovejero-Benito_2018 | not_relevant | 0 | 0 | The paper studies pharmacogenomics of adalimumab and infliximab, not phellodendron_amurense_bark. |
| popPK | Paci_2026 | irrelevant | 0 | 0 | The paper is a clinical effectiveness study of adalimumab and ixekizumab in psoriatic arthritis and contains no pharmacokinetic data for phellodendron_amurense_bark. |
| popPK | Pan_2020 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of ustekinumab, not phellodendron_amurense_bark. |
| popPK | Pan_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for adalimumab, not phellodendron_amurense_bark. |
| popPK | Pang_2020 | irrelevant | 0 | 0 | The paper discusses the pharmacokinetics of risankizumab, not phellodendron_amurense_bark. |
| popPK | Pedder_2022 | irrelevant | 0 | 0 | The paper is a methodological study on network meta-analysis for psoriasis biologics and does not contain pharmacokinetic data for phellodendron_amurense_bark. |
| popPK | Picariello_2024 | irrelevant | 0 | 0 | The paper is a clinical trial of a digital cognitive-behavioral therapy program for depression and anxiety, containing no pharmacokinetic data for phellodendron_amurense_bark. |
| PGx | Pilkington_1992 | not_relevant | 0 | 0 | The paper reviews the pharmacology of acitretin, not phellodendron_amurense_bark, and does not report pharmacogenomic effects. |
| popPK | Prakash_2026 | irrelevant | 0 | 0 | The paper is a review of phytochemicals for Type 2 Diabetes and does not contain pharmacokinetic data for Phellodendron amurense bark. |
| PGx | Raposo_2017 | not_relevant | 0 | 0 | The paper discusses ustekinumab and psoriasis, not phellodendron_amurense_bark. |
| PGx | Roberts_2018 | not_relevant | 0 | 0 | The paper reviews ustekinumab for psoriatic arthritis and does not mention phellodendron_amurense_bark or any pharmacogenomic effects. |
| popPK | Rodriguez-Fernandez_2024 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of secukinumab, not phellodendron_amurense_bark. |
| popPK | Rodríguez-Fernández_2022 | irrelevant | 0 | 0 | The paper is a review of pharmacokinetics for monoclonal antibodies used in psoriasis and does not contain any data for phellodendron_amurense_bark. |
| popPK | Rodríguez-Fernández_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ustekinumab, not phellodendron_amurense_bark. |
| popPK | Romero_2026 | irrelevant | 0 | 0 | The paper is a review of immunometabolic mechanisms in psoriatic disease and does not contain pharmacokinetic data for Phellodendron amurense bark. |
| PGx | Ruiz_2021 | not_relevant | 0 | 0 | The paper discusses pharmacogenomics in psoriasis and does not mention phellodendron_amurense_bark. |
| PGx | Ryan_2017 | not_relevant | 0 | 0 | The paper discusses pharmacogenetics in psoriasis treatment, not the pharmacokinetics or pharmacodynamics of Phellodendron amurense bark. |
| popPK | Salinger_2014 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of brodalumab, not phellodendron_amurense_bark. |
| popPK | Sathe_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of CYP probe substrates (midazolam, caffeine, S-warfarin) in psoriasis patients, not phellodendron_amurense_bark. |
| PGx | Sathe_2021 | not_relevant | 0 | 0 | The paper investigates the effect of psoriasis (a disease state) on CYP probe substrates, not the effect of a gene variant on the pharmacokinetics of Phellodendron amurense bark. |
| popPK | Shao_2022 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics of ustekinumab, not phellodendron_amurense_bark. |
| popPK | Sharma_2020 | irrelevant | 0 | 0 | The study focuses on coal tar lotion formulation and dermatokinetics in rats, not the pharmacokinetics of phellodendron_amurense_bark. |
| popPK | Soenen_2022 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and therapeutic drug monitoring of secukinumab, not phellodendron_amurense_bark. |
| popPK | Soenen_2024 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics and exposure-response of guselkumab, not phellodendron_amurense_bark. |
| popPK | Strober_2026 | irrelevant | 0 | 0 | The paper is a clinical efficacy study of apremilast for psoriasis and contains no pharmacokinetic data for phellodendron_amurense_bark. |
| popPK | Suleiman_2019 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for risankizumab, not phellodendron_amurense_bark. |
| popPK | Suleiman_2020 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and exposure-response of risankizumab, not phellodendron_amurense_bark. |
| popPK | Sun_2005 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for efalizumab, not phellodendron_amurense_bark. |
| popPK | Tabrizi_2010 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of ABX-IL8 (a monoclonal antibody), not phellodendron_amurense_bark. |
| popPK | Taner_2026 | irrelevant | 0 | 0 | The paper is a clinical study on psoriasis treatments (IL-17/IL-23 inhibitors) and does not involve phellodendron_amurense_bark or pharmacokinetic modeling. |
| popPK | Thakre_2022 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for risankizumab, not phellodendron_amurense_bark. |
| popPK | Tham_2014 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ixekizumab, not phellodendron_amurense_bark. |
| PGx | Thng_2010 | not_relevant | 0 | 0 | The paper discusses pharmacogenomics in psoriasis and does not mention Phellodendron amurense bark or any specific PK/PD parameters for it. |
| popPK | Thomas_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for risankizumab, not phellodendron_amurense_bark. |
| popPK | Tian_2005 | irrelevant | 0 | 0 | The paper studies the mechanism of action of isochamaejasmin from Stellera chamaejasme, not the pharmacokinetics of phellodendron_amurense_bark. |
| popPK | Tian_2022 | irrelevant | 0 | 0 | The paper studies triazolopyridine derivatives (AhR agonists) for psoriasis, not phellodendron_amurense_bark. |
| popPK | Tian_2026 | irrelevant | 0 | 0 | The paper is a dermoscopic colorimetry study for psoriasis monitoring and contains no pharmacokinetic data for phellodendron_amurense_bark. |
| popPK | Timmermann_2019 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for Brodalumab, not phellodendron_amurense_bark. |
| PGx | Valentini_2016 | not_relevant | 0 | 0 | The paper describes a diagnostic test for SNPs in psoriasis patients and does not report pharmacokinetic or pharmacodynamic effects of phellodendron_amurense_bark. |
| PGx | Van_1994 | not_relevant | 0 | 0 | The paper discusses methotrexate in psoriasis and does not mention phellodendron_amurense_bark or any pharmacogenomic effects. |
| PGx | Vasilopoulos_2012 | not_relevant | 0 | 0 | The paper investigates pharmacogenomics of anti-TNF therapy in psoriasis, not phellodendron_amurense_bark. |
| popPK | Venkatraman_2004 | irrelevant | 0 | 0 | The paper studies alpha-lipoic acid-based PPARgamma agonists (BP-1003, BP-1017) for skin diseases and does not involve phellodendron_amurense_bark or its pharmacokinetics. |
| PGx | Verbenko_2020 | not_relevant | 0 | 0 | The paper studies apremilast, not phellodendron_amurense_bark. |
| PGx | Wallace_2025 | not_relevant | 0 | 0 | The paper discusses MDA5 variants and autoimmune disease risk, not pharmacogenomics of Phellodendron amurense bark. |
| PGx | Wang_2023 | not_relevant | 0 | 0 | The paper reviews pharmacogenomics for psoriasis treatments and does not mention Phellodendron amurense bark. |
| PGx | Warren_1989 | not_relevant | 0 | 0 | The paper discusses retinoids for psoriasis and does not mention phellodendron_amurense_bark or any pharmacogenomic effects. |
| PGx | Warren_2005 | not_relevant | 0 | 0 | The paper discusses methotrexate for psoriasis, not phellodendron_amurense_bark. |
| PGx | Warren_2009 | not_relevant | 0 | 0 | The paper is a general review of psoriasis treatment directions and does not mention phellodendron_amurense_bark or specific pharmacogenomic effects on its PK/PD parameters. |
| PGx | Weber_2009 | not_relevant | 0 | 0 | The paper discusses fumaric acid esters for granuloma annulare and does not mention phellodendron_amurense_bark or any pharmacogenomic effects. |
| PGx | Weger_2007 | not_relevant | 0 | 0 | The paper investigates genetic associations with psoriasis susceptibility, not the pharmacokinetics or pharmacodynamics of Phellodendron amurense bark. |
| PGx | Wegermann_2021 | not_relevant | 0 | 0 | The paper investigates genetic associations with NAFLD fibrosis and does not involve the drug Phellodendron amurense bark or its pharmacokinetic/pharmacodynamic parameters. |
| popPK | Werz_2000 | irrelevant | 0 | 0 | The paper studies vitamin D receptor agonists, not phellodendron_amurense_bark. |
| popPK | Wiczling_2010 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of otelixizumab, not phellodendron_amurense_bark. |
| popPK | Wojciechowski_2022 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for abrocitinib, not phellodendron_amurense_bark. |
| popPK | Wojciechowski_2022_2 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and pharmacodynamics of abrocitinib, not phellodendron_amurense_bark. |
| PGx | Woolf_2010 | not_relevant | 0 | 0 | The paper is a review of pharmacogenetics in psoriasis and does not mention Phellodendron amurense bark or report specific PK/PD effects for it. |
| popPK | Wu_2006 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of muM17 (a surrogate monoclonal antibody) and efalizumab, not phellodendron_amurense_bark. |
| popPK | Wu_2026 | irrelevant | 0 | 0 | The paper is a study on psoriasis and skin aging using transcriptomics and cell lines, with no mention of phellodendron_amurense_bark or pharmacokinetics. |
| popPK | Xia_2021 | irrelevant | 0 | 0 | The paper describes the design of necroptosis inhibitors and their in vitro activity, containing no pharmacokinetic data for phellodendron_amurense_bark. |
| popPK | Xian_2026 | irrelevant | 0 | 0 | The paper focuses on the synthesis and anti-inflammatory pharmacodynamics of imperatorin derivatives, not the pharmacokinetics of phellodendron_amurense_bark. |
| popPK | Xiao_2026 | irrelevant | 0 | 0 | The paper is an epidemiological study on the global prevalence of autoimmune diseases and contains no pharmacokinetic data for phellodendron_amurense_bark. |
| popPK | Xu_2017 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic effects of Suo Quan Wan on bladder function in rats, not the pharmacokinetics of Phellodendron amurense bark. |
| popPK | Yan_2010 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of bakuchiol from Psoralea corylifolia, not phellodendron_amurense_bark. |
| popPK | Yang_2007 | irrelevant | 0 | 0 | The study focuses on the enzyme induction properties of 8-methoxypsoralen, not the pharmacokinetics of phellodendron_amurense_bark. |
| popPK | Yao_2018 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for guselkumab, not phellodendron_amurense_bark. |
| PGx | Yao_2025 | not_relevant | 0 | 0 | The paper is a case report on the clinical efficacy of apremilast and secukinumab for psoriasis and does not mention phellodendron_amurense_bark or any pharmacogenomic analysis. |
| PGx | Yim_2015 | not_relevant | 0 | 0 | The paper reviews copy number variations in autoimmune disorders and does not mention phellodendron_amurense_bark or any specific pharmacokinetic/pharmacodynamic parameters. |
| popPK | Yu_2026 | irrelevant | 0 | 0 | The paper studies bone health outcomes in psoriasis patients treated with secukinumab or adalimumab, and contains no pharmacokinetic data for phellodendron_amurense_bark. |
| PGx | Yuan_2024 | not_relevant | 0 | 0 | The paper discusses the treatment of acrodermatitis continua of Hallopeau and does not mention phellodendron_amurense_bark or any pharmacogenomic effects. |
| PGx | Yélamos_2015 | not_relevant | 0 | 0 | The paper discusses methotrexate, not phellodendron_amurense_bark. |
| popPK | Zang_2016 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics (dose-response) of benvitimod cream for psoriasis, not the pharmacokinetics of phellodendron_amurense_bark. |
| popPK | Zhao_2025 | irrelevant | 0 | 0 | The paper focuses on the design and biological evaluation of Tapinarof analogues for psoriasis and does not involve phellodendron_amurense_bark or its pharmacokinetics. |
| popPK | Zhiwei_2025 | irrelevant | 0 | 0 | The paper describes a pharmacokinetic model for secukinumab, not phellodendron_amurense_bark. |
| popPK | Zhou_2010 | irrelevant | 0 | 0 | The study focuses on ustekinumab, a monoclonal antibody, and does not involve phellodendron_amurense_bark. |
| popPK | Zhou_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of ustekinumab, not phellodendron_amurense_bark. |
| popPK | Zhu_2010 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for ustekinumab, not phellodendron_amurense_bark. |
| popPK | Ziade_2026 | irrelevant | 0 | 0 | The paper is a clinical epidemiology study on axial spondyloarthritis in Arab countries and does not contain any pharmacokinetic data for phellodendron_amurense_bark. |
| PGx | de_2025 | not_relevant | 0 | 0 | The paper studies pharmacogenomics of biologic drugs in psoriasis, not phellodendron_amurense_bark. |
| popPK | van_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for adalimumab, not phellodendron_amurense_bark. |
| popPK | Ünal_2026 | irrelevant | 0 | 0 | The paper is a clinical study on biologic therapy for psoriasis and does not involve phellodendron_amurense_bark or pharmacokinetic modeling. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bphellodendron_amurense_bark%5D&amp;body=Drug%3A%20phellodendron_amurense_bark%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_phellodendron_amurense_bark%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-14 17:03 UTC</sub>
