import React, { useState } from 'react';
import './AccountPage.scss';
import logoHeader from "../assets/InBitsky-logo.png"
import BigWinFrame from "../assets/big-win-frame.png"
import ProfileFrame from "../assets/proofile-frame.png"
import TitleFrame from "../assets/Title-frame.png"
import UserImg from "../assets/user-img.png"
import { Container, Row, Col, Form, Button, Image, Dropdown  } from 'react-bootstrap';
const AccountPage = () => {
    const [activeTab, setActiveTab] = useState('myAccount');
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        userName: '',
        dateOfBirth: '',
        email: '',
        phone: '',
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const renderContent = () => {
        switch (activeTab) {
            case 'myAccount':
                return (
                    <Container className="account-form my-5">
                        <Row className="justify-content-center">

                            <Col lg={4} md={5} className="text-center mb-4 mb-lg-0 d-flex align-item-center">
                                <div className="profile-frame p-4">
                                    <Image
                                        src={ProfileFrame}
                                        alt="Profile"
                                        roundedCircle
                                        fluid
                                        className="mb-3 shadow"

                                    />
                                    <h5 className="name mb-0"><span>{formData.firstName}</span> {formData.lastName} <br /><small>{formData.userName}</small> </h5>
                                </div>
                            </Col>


                            <Col lg={8} md={7}>
                                <div className="form-account p-4">
                                    <Form>
                                        <Row>
                                            <Col md={6}>
                                                <div className='input-wrapper dot-first'>
                                                <div  className='name-box'>
                                                    <Form.Group className="mb-3" controlId="firstName">
                                                        <Form.Control
                                                            type="text"
                                                            name="firstName"
                                                            placeholder="First Name"
                                                            value={formData.firstName}
                                                            onChange={handleInputChange}
                                                           
                                                        />
                                                    </Form.Group>
                                                    </div>
                                                </div>
                                            </Col>
                                            <Col md={6}>
                                                <div className='input-wrapper'>
                                                    <Form.Group className="mb-3" controlId="lastName">
                                                        <Form.Control
                                                            type="text"
                                                            name="lastName"
                                                            placeholder="Last Name"
                                                            value={formData.lastName}
                                                            onChange={handleInputChange}
                                                        />
                                                    </Form.Group>
                                                </div>
                                            </Col>

                                            <Col md={6}>
                                                <div className='input-wrapper dot-first'>
                                                    <div  className='name-box'>
                                                    <Form.Group className="mb-3" controlId="userName">
                                                        <Form.Control
                                                            type="text"
                                                            name="userName"
                                                            placeholder="User Name"
                                                            value={formData.userName}
                                                            onChange={handleInputChange}
                                                        />
                                                    </Form.Group>
                                                    </div>
                                                </div>
                                            </Col>

                                            <Col md={6}>
                                                <div className='input-wrapper'>
                                                    <Form.Group className="mb-3" controlId="dateOfBirth">
                                                        <Form.Control
                                                            type="date"
                                                            name="dateOfBirth"
                                                            value={formData.dateOfBirth}
                                                            onChange={handleInputChange}
                                                        />
                                                    </Form.Group>
                                                </div>
                                            </Col>
                                            <Col md={6}>
                                                <div className='input-wrapper dot-first'>
                                                     <div  className='name-box'>
                                                    <Form.Group className="mb-3" controlId="email">
                                                        <Form.Control
                                                            type="email"
                                                            name="email"
                                                            placeholder="Email Address"
                                                            value={formData.email}
                                                            onChange={handleInputChange}
                                                        />
                                                    </Form.Group>
                                                    </div>
                                                </div>
                                            </Col>
                                            <Col md={6}>
                                                <div className='input-wrapper'>
                                                    <Form.Group className="mb-4" controlId="phone">
                                                        <Form.Control
                                                            type="tel"
                                                            name="phone"
                                                            placeholder="Phone Number"
                                                            value={formData.phone}
                                                            onChange={handleInputChange}
                                                        />
                                                    </Form.Group>
                                                </div>
                                            </Col>
                                        </Row>
                                        <div className="d-grid pt-4">
                                            <button className="play-now-btn">
                                                Play Now
                                            </button>
                                        </div>
                                    </Form>
                                </div>
                            </Col>
                        </Row>
                    </Container>
                );
            case 'wallet':
                return <div>Wallet Content </div>;
            case 'transactions':
                return <div>All Transactions Content </div>;
            case 'affiliates':
                return <div>My Affiliates Content </div>;
            default:
                return null;
        }
    };

    return (
        <div className="account-page">
            <header className='account-header'>
                <div className="logo"><img src={logoHeader} alt="logo" /></div>
                <div className='header-right'>
                    <div className="big-off-market" style={{ backgroundImage: `url(${BigWinFrame})` }}><span>Off Market</span> </div>
                    <div class="input-container">
                        <div class="input-wrapper">
                            <div class="input-inner">
                                <input type="text" class="input-field" placeholder="10,000" value="10,000" />
                                <span class="currency">USD</span>
                                <button class="add-button"></button>
                            </div>
                        </div>
                    </div>
                    <div className="profile-icon">
                        <div className='profile-img'>
                            <img src={UserImg} alt="" />
                        </div>
                        <Dropdown>
                            <Dropdown.Toggle variant="success" id="dropdown-basic">
                                John 123
                            </Dropdown.Toggle>
                            <Dropdown.Menu >
                                <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                                <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
                                <Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>
                    </div>
                </div>
            </header>
            <div className="tabs">
                <div className='tab-btn-wrap'>
                    <button className={`tab ${activeTab === 'myAccount' ? 'active' : ''}`} onClick={() => setActiveTab('myAccount')}>
                        My Account
                    </button>
                </div>
                <div className='tab-btn-wrap'>
                    <button className={`tab ${activeTab === 'wallet' ? 'active' : ''}`} onClick={() => setActiveTab('wallet')}>
                        Wallet
                    </button>
                </div>
                <div className='tab-btn-wrap'>
                    <button
                        className={`tab ${activeTab === 'transactions' ? 'active' : ''}`}
                        onClick={() => setActiveTab('transactions')}
                    >
                        All Transactions
                    </button>
                </div>
                <div className='tab-btn-wrap'>
                    <button
                        className={`tab ${activeTab === 'affiliates' ? 'active' : ''}`}
                        onClick={() => setActiveTab('affiliates')}
                    >
                        My Affiliates
                    </button>
                </div>
            </div>
            <div className="content">
                <div className="profile-title" style={{ backgroundImage: `url(${TitleFrame})` }}>
                    <h2>My Account</h2>
                </div>
                {renderContent()}
            </div>
        </div>
    );
};

export default AccountPage;